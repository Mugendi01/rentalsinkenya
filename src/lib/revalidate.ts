import { revalidatePath } from 'next/cache';

/**
 * Purges Next.js full route cache and ISR data cache across all public discovery pages.
 * Must be invoked whenever properties or site settings are created, updated, status-toggled, or deleted.
 */
export function revalidateListingPaths(slug?: string | null) {
  try {
    // Revalidate root layout to purge cache across all pages, feeds and filter combinations
    revalidatePath('/', 'layout');

    // Revalidate individual discovery feeds and pages explicitly
    revalidatePath('/', 'page');
    revalidatePath('/rentals', 'page');
    revalidatePath('/properties', 'page');
    revalidatePath('/airbnbs', 'page');

    // Revalidate individual property page if slug is provided
    if (slug) {
      revalidatePath(`/properties/${slug}`, 'page');
    }

    // Revalidate dynamic sitemap
    revalidatePath('/sitemap.xml');
  } catch (error) {
    // revalidatePath throws in non-request contexts or static pre-renders
    console.warn('Notice: Path cache revalidation skipped:', error);
  }
}
