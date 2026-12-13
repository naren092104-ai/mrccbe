interface CloudflareEnv {
  RESEND_API_KEY?: string;
  CONTACT_FROM_EMAIL?: string;
  CONTACT_RECIPIENT_EMAIL?: string;
}

interface ContactPayload {
  fullName?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export async function onRequestPost(context: {
  request: Request;
  env: CloudflareEnv;
}): Promise<Response> {
  const headers = {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store',
  };

  let body: ContactPayload;
  try {
    body = (await context.request.json()) as ContactPayload;
  } catch {
    return new Response(
      JSON.stringify({ error: 'Invalid JSON request body.' }),
      { status: 400, headers }
    );
  }

  const fullName = (body.fullName ?? '').trim();
  const email = (body.email ?? '').trim();
  const phone = (body.phone ?? '').trim();
  const subject = (body.subject ?? '').trim();
  const message = (body.message ?? '').trim();

  if (fullName.length < 2 || fullName.length > 120) {
    return new Response(
      JSON.stringify({ error: 'Please provide your full name (2–120 characters).' }),
      { status: 400, headers }
    );
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 160) {
    return new Response(
      JSON.stringify({ error: 'Please provide a valid email address.' }),
      { status: 400, headers }
    );
  }
  if (phone.length < 7 || phone.length > 30) {
    return new Response(
      JSON.stringify({ error: 'Please provide a valid phone number.' }),
      { status: 400, headers }
    );
  }
  if (subject.length < 3 || subject.length > 160) {
    return new Response(
      JSON.stringify({ error: 'Please provide a brief inquiry subject.' }),
      { status: 400, headers }
    );
  }
  if (message.length < 10 || message.length > 4000) {
    return new Response(
      JSON.stringify({ error: 'Please enter a message of at least 10 characters.' }),
      { status: 400, headers }
    );
  }

  const resendApiKey = context.env.RESEND_API_KEY;
  if (!resendApiKey) {
    return new Response(
      JSON.stringify({
        code: 'EMAIL_SERVICE_UNCONFIGURED',
        error:
          'Direct email relay is not configured on this server yet. Please use the pre-filled Email or WhatsApp option below to reach MRC directly.',
      }),
      { status: 503, headers }
    );
  }

  const recipient =
    context.env.CONTACT_RECIPIENT_EMAIL || 'materialresearchcentrecbe@gmail.com';
  const fromAddress =
    context.env.CONTACT_FROM_EMAIL || 'MRC Website <onboarding@resend.dev>';

  const textBody = [
    'New Institutional Inquiry — Materials Research Center (MRC)',
    '------------------------------------------------------------',
    `Full Name: ${fullName}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Subject: ${subject}`,
    '',
    'Message:',
    message,
  ].join('\n');

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [recipient],
        reply_to: sanitizeHeaderValue(email),
        subject: `[MRC Inquiry] ${sanitizeHeaderValue(subject)}`,
        text: textBody,
      }),
    });

    if (!resendResponse.ok) {
      return new Response(
        JSON.stringify({
          error:
            'The mail delivery provider rejected the request. Please contact MRC directly via email or WhatsApp.',
        }),
        { status: 502, headers }
      );
    }

    return new Response(
      JSON.stringify({
        ok: true,
        message: 'Your inquiry has been transmitted to Material Research Center.',
      }),
      { status: 200, headers }
    );
  } catch {
    return new Response(
      JSON.stringify({
        error:
          'Unable to reach the email delivery service. Please send your inquiry directly via email or WhatsApp.',
      }),
      { status: 502, headers }
    );
  }
}
