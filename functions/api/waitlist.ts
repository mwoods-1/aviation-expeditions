// Cloudflare Pages Function - adds email to AWS SES Contact List for 2027 flash sale waitlist
import { SignatureV4 } from '@smithy/signature-v4';
import { Sha256 } from '@aws-crypto/sha256-js';

const CONTACT_LIST_NAME = '2027-waitlist';

async function sesRequest(
  signer: SignatureV4,
  region: string,
  method: string,
  path: string,
  body: string
): Promise<Response> {
  const hostname = `email.${region}.amazonaws.com`;
  const signed = await signer.sign({
    method,
    hostname,
    path,
    protocol: 'https:',
    headers: {
      'Content-Type': 'application/json',
      host: hostname,
    },
    body,
  });

  return fetch(`https://${hostname}${path}`, {
    method,
    headers: signed.headers as HeadersInit,
    body,
  });
}

export async function onRequestPost(context: any) {
  try {
    const body = await context.request.json();
    const { name, email } = body;

    if (!name || !email) {
      return json({ error: 'Name and email are required.' }, 400);
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return json({ error: 'Invalid email address.' }, 400);
    }

    const AWS_REGION = context.env.AWS_REGION || 'us-east-1';
    const FROM_EMAIL = context.env.FROM_EMAIL || context.env.CONTACT_EMAIL;

    if (!context.env.AWS_ACCESS_KEY_ID || !context.env.AWS_SECRET_ACCESS_KEY) {
      throw new Error('AWS credentials not configured');
    }

    const signer = new SignatureV4({
      service: 'ses',
      region: AWS_REGION,
      credentials: {
        accessKeyId: context.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: context.env.AWS_SECRET_ACCESS_KEY,
      },
      sha256: Sha256,
    });

    // Step 1: Create contact list (idempotent — 409 means it already exists)
    const createListRes = await sesRequest(
      signer, AWS_REGION, 'POST', '/v2/email/contact-lists',
      JSON.stringify({
        ContactListName: CONTACT_LIST_NAME,
        Description: 'Aviation Expeditions 2027 Season Flash Sale Waitlist',
      })
    );
    if (!createListRes.ok && createListRes.status !== 409) {
      console.warn('Contact list creation warning:', await createListRes.text());
    }

    // Step 2: Add contact (409 = already subscribed, treat as success)
    const createContactRes = await sesRequest(
      signer, AWS_REGION, 'POST',
      `/v2/email/contact-lists/${CONTACT_LIST_NAME}/contacts`,
      JSON.stringify({
        EmailAddress: email,
        AttributesData: JSON.stringify({ name }),
        UnsubscribeAll: false,
      })
    );
    if (!createContactRes.ok && createContactRes.status !== 409) {
      const err = await createContactRes.text();
      console.error('Failed to add contact:', err);
      throw new Error('Failed to add to waitlist');
    }

    // Step 3: Send confirmation email to the customer
    const confirmationText = [
      `Hi ${name},`,
      '',
      "You're on the waitlist! We'll email you on November 1st when 2027 bookings open for our flash sale window (November 1 – January 31, 2027).",
      '',
      'Spots fill fast — keep an eye on your inbox.',
      '',
      'See you in the skies,',
      'Sven',
      'Aviation Expeditions',
      '',
      'Fairbanks, Alaska',
      'Phone: 907-355-7088',
      'Email: inquiries@aviation-expeditions.com',
      'Web: aviation-expeditions.com',
    ].join('\n');

    const confirmRes = await sesRequest(
      signer, AWS_REGION, 'POST', '/v2/email/outbound-emails',
      JSON.stringify({
        Content: {
          Simple: {
            Subject: {
              Data: "You're on the list — Aviation Expeditions 2027 Flash Sale",
              Charset: 'UTF-8',
            },
            Body: {
              Text: { Data: confirmationText, Charset: 'UTF-8' },
            },
          },
        },
        Destination: { ToAddresses: [email] },
        FromEmailAddress: FROM_EMAIL,
        ReplyToAddresses: [FROM_EMAIL],
      })
    );
    if (!confirmRes.ok) {
      // Don't fail the signup — contact is already on the list
      console.warn('Confirmation email failed:', await confirmRes.text());
    }

    console.log(`✅ Waitlist signup: ${name} <${email}>`);
    return json({ message: 'Successfully joined the waitlist!' }, 200);
  } catch (error) {
    console.error('Waitlist error:', error);
    return json({ error: 'An unexpected error occurred. Please try again.' }, 500);
  }
}

function json(data: object, status: number) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
