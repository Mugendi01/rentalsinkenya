-- =====================================================================
-- Rentals Kenya - Supabase RLS / API Exposure Hardening (Production Ready)
-- Run in the Supabase SQL editor (or psql against DIRECT_URL).
--
-- Required Behaviour:
-- 1. Only authorised administrators (via Prisma/service-role) can create, edit,
--    publish, or delete property listings.
-- 2. Public visitors can read published listings (status = 'AVAILABLE') and their photos.
-- 3. Public visitors CANNOT access drafts or unpublished listings (status = 'HIDDEN'/'RESERVED'/'SOLD').
-- 4. Public visitors CANNOT access private administrative information (User, AuditLog, Enquiry, ViewingRequest).
-- 5. Storage: property-images bucket is public-read so listing photographs display correctly.
--    Write/modify/delete in storage is restricted to the server service-role.
--
-- Safe to re-run. Wrapped in a transaction; take a backup first
-- (Supabase Dashboard -> Database -> Backups).
-- =====================================================================

-- 0. Audit BEFORE
SELECT c.relname AS table_name, c.relrowsecurity AS rls_enabled, c.relforcerowsecurity AS rls_forced
FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE n.nspname = 'public' AND c.relkind IN ('r', 'p')
ORDER BY 1;

SELECT grantee, table_name, string_agg(privilege_type, ', ' ORDER BY privilege_type) AS privileges
FROM information_schema.role_table_grants
WHERE table_schema = 'public' AND grantee IN ('anon', 'authenticated')
GROUP BY grantee, table_name ORDER BY table_name, grantee;

SELECT schemaname, tablename, policyname, roles, cmd, qual, with_check
FROM pg_policies WHERE schemaname IN ('public', 'storage') ORDER BY schemaname, tablename;

BEGIN;

-- 1. Enable Row Level Security (RLS) on ALL tables in the public schema
DO $$
DECLARE t record;
BEGIN
  FOR t IN
    SELECT c.relname FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = 'public' AND c.relkind IN ('r', 'p')
  LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t.relname);
  END LOOP;
END $$;

-- 2. Remove all existing permissive policies on public tables
DO $$
DECLARE p record;
BEGIN
  FOR p IN
    SELECT tablename, policyname FROM pg_policies
    WHERE schemaname = 'public' AND roles && ARRAY['anon', 'authenticated', 'public']::name[]
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I', p.policyname, p.tablename);
  END LOOP;
END $$;

-- 3. Revoke ALL default API access to public tables
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM anon, authenticated;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA public FROM anon, authenticated;
REVOKE EXECUTE ON ALL FUNCTIONS IN SCHEMA public FROM anon, authenticated, public;

-- 4. Grant SELECT ONLY on public discovery tables (Property, Images, Amenities, Locations, Settings)
GRANT SELECT ON public."Property" TO anon, authenticated;
GRANT SELECT ON public."PropertyImage" TO anon, authenticated;
GRANT SELECT ON public."Amenity" TO anon, authenticated;
GRANT SELECT ON public."PropertyAmenity" TO anon, authenticated;
GRANT SELECT ON public."Location" TO anon, authenticated;
GRANT SELECT ON public."SiteSetting" TO anon, authenticated;

-- Ensure User, AuditLog, Enquiry, ViewingRequest, SavedListing remain STRICTLY REVOKED from anon/authenticated
-- (No grant given, keeping private admin & customer data protected)

-- 5. Define Granular Row Level Security (RLS) Policies

-- 5A. Property: Public visitors can ONLY select available, published listings
CREATE POLICY "Public read published listings only"
ON public."Property" FOR SELECT
TO anon, authenticated
USING (status = 'AVAILABLE');

-- 5B. PropertyImage: Public visitors can ONLY view images belonging to published listings
CREATE POLICY "Public read available property images"
ON public."PropertyImage" FOR SELECT
TO anon, authenticated
USING (
  EXISTS (
    SELECT 1 FROM public."Property" p
    WHERE p.id = "PropertyImage"."propertyId"
      AND p.status = 'AVAILABLE'
  )
);

-- 5C. Amenity, PropertyAmenity, Location, SiteSetting: Public read
CREATE POLICY "Public read amenities"
ON public."Amenity" FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Public read property amenities"
ON public."PropertyAmenity" FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Public read locations"
ON public."Location" FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Public read site settings"
ON public."SiteSetting" FOR SELECT
TO anon, authenticated
USING (true);

-- 6. Storage Security: Ensure "property-images" bucket is public-read
UPDATE storage.buckets
SET public = true,
    file_size_limit = 8388608,
    allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']
WHERE id = 'property-images';

-- Remove any rogue mutating policies on storage for API roles
DO $$
DECLARE p record;
BEGIN
  FOR p IN
    SELECT policyname FROM pg_policies
    WHERE schemaname = 'storage' AND tablename = 'objects'
      AND roles && ARRAY['anon', 'authenticated', 'public']::name[]
      AND cmd IN ('INSERT', 'UPDATE', 'DELETE')
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON storage.objects', p.policyname);
  END LOOP;
END $$;

-- Ensure public SELECT policy exists on storage.objects for property-images
DROP POLICY IF EXISTS "Public Read Access for property-images" ON storage.objects;
CREATE POLICY "Public Read Access for property-images"
ON storage.objects FOR SELECT
TO anon, authenticated, public
USING (bucket_id = 'property-images');

COMMIT;

-- 7. Audit AFTER - Expected:
-- - RLS enabled on all tables
-- - Property only returns published rows to anon
-- - User, AuditLog, Enquiry, ViewingRequest return 0 rows to anon
-- - Storage objects in property-images can be read by public
SELECT c.relname AS table_name, c.relrowsecurity AS rls_enabled
FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE n.nspname = 'public' AND c.relkind IN ('r', 'p') ORDER BY 1;
