import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getSiteSettings } from '@/lib/settings';
import { sendContactMessageNotification } from '@/lib/email';
import { contactMessageSchema } from '@/lib/validations';

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Please submit a valid message.' }, { status: 400 });
  }

  const parsed = contactMessageSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Please check the form and try again.' },
      { status: 400 }
    );
  }

  const contact = parsed.data;
  try {
    await prisma.enquiry.create({
      data: {
        fullName: contact.fullName,
        phone: contact.phone,
        email: contact.email,
        preferredContact: contact.preferredContact,
        investmentPurpose: 'OTHER',
        message: contact.message,
        status: 'NEW',
      },
    });
  } catch (error) {
    console.error('Could not save contact form submission:', error);
    return NextResponse.json(
      { error: 'We could not save your message. Please call or WhatsApp us instead.' },
      { status: 500 }
    );
  }

  let notificationSent = false;
  try {
    const settings = await getSiteSettings();
    const result = await sendContactMessageNotification({
      to: settings.email,
      name: contact.fullName,
      email: contact.email,
      phone: contact.phone,
      preferredContact: contact.preferredContact,
      message: contact.message,
    });
    notificationSent = result.success;
    if (!result.success) {
      console.error('Contact message saved, but the notification email was not sent:', result.error);
    }
  } catch (error) {
    console.error('Contact message saved, but the notification email failed:', error);
  }

  return NextResponse.json({ success: true, notificationSent }, { status: 201 });
}
