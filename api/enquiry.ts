import type { IncomingMessage, ServerResponse } from 'node:http';
import nodemailer from 'nodemailer';

export interface EnquiryPayload {
  name?: string;
  businessName?: string;
  phone?: string;
  email?: string;
  service?: string;
  packageName?: string;
  billingPreference?: string;
  setupFee?: string;
  subscriptionAmount?: string;
  usersCount?: string;
  message?: string;
  source?: string;
  /** Optional honeypot field — bots fill this, humans leave it blank */
  website?: string;
}

export interface EnquiryResult {
  status: number;
  body: {
    ok: boolean;
    message?: string;
    error?: string;
    code?: string;
    fieldErrors?: Record<string, string>;
  };
}

const DEFAULT_RECIPIENT = 'skeneticdigital@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export function validateEnquiry(payload: EnquiryPayload): {
  valid: boolean;
  data?: {
    name: string;
    businessName: string;
    phone: string;
    email: string;
    service: string;
    packageName: string;
    billingPreference: string;
    setupFee: string;
    subscriptionAmount: string;
    usersCount: string;
    message: string;
    source: string;
  };
  fieldErrors?: Record<string, string>;
} {
  const name = cleanString(payload.name, 120);
  const businessName = cleanString(payload.businessName, 160);
  const phone = cleanString(payload.phone, 30);
  const email = cleanString(payload.email, 160);
  const service = cleanString(payload.service, 160) || 'General Consultation';
  const packageName = cleanString(payload.packageName, 200) || 'Not specified';
  const billingPreference = cleanString(payload.billingPreference, 40);
  const setupFee = cleanString(payload.setupFee, 40);
  const subscriptionAmount = cleanString(payload.subscriptionAmount, 60);
  const usersCount = cleanString(payload.usersCount, 60);
  const message = cleanString(payload.message, 3000);
  const source = cleanString(payload.source, 120) || 'Website Enquiry Form';

  const fieldErrors: Record<string, string> = {};

  if (!name || name.length < 2) {
    fieldErrors.name = 'Please enter your full name (at least 2 characters).';
  }

  const digits = phone.replace(/\D/g, '');
  if (!phone || digits.length < 8 || digits.length > 15) {
    fieldErrors.phone = 'Please enter a valid phone number (8 to 15 digits).';
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    fieldErrors.email = 'Please provide a valid email address.';
  }

  if (!service) {
    fieldErrors.service = 'Please select a service.';
  }

  if (!message || message.length < 10) {
    fieldErrors.message = 'Please enter your message or requirements (at least 10 characters).';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { valid: false, fieldErrors };
  }

  return {
    valid: true,
    data: {
      name,
      businessName,
      phone,
      email,
      service,
      packageName,
      billingPreference,
      setupFee,
      subscriptionAmount,
      usersCount,
      message,
      source,
    },
  };
}

export async function processEnquiry(payload: EnquiryPayload): Promise<EnquiryResult> {
  // Silently ignore honeypot submissions
  if (payload.website && payload.website.trim().length > 0) {
    return {
      status: 200,
      body: { ok: true, message: 'Thank you for your enquiry.' },
    };
  }

  const validation = validateEnquiry(payload);
  if (!validation.valid || !validation.data) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Please check the highlighted fields and try again.',
        fieldErrors: validation.fieldErrors,
      },
    };
  }

  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const smtpSecure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE.toLowerCase() === 'true'
      : smtpPort === 465;
  const recipientEmail = process.env.ENQUIRY_TO_EMAIL?.trim() || DEFAULT_RECIPIENT;
  const fromName = process.env.SMTP_FROM_NAME?.trim() || 'Skenetic Digital Website';

  if (!smtpUser || !smtpPass) {
    return {
      status: 503,
      body: {
        ok: false,
        code: 'SMTP_NOT_CONFIGURED',
        error:
          'Email delivery is not configured on the server yet (missing SMTP_USER / SMTP_PASS). Please contact us directly on WhatsApp or call +91 9080917850.',
      },
    };
  }

  const {
    name,
    businessName,
    phone,
    email,
    service,
    packageName,
    billingPreference,
    setupFee,
    subscriptionAmount,
    usersCount,
    message,
    source,
  } = validation.data;
  const submittedAt = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const phoneClean = phone.replace(/[^\d+]/g, '');
  const subjectLine = `[Skenetic Digital Enquiry] ${service}${
    packageName && packageName !== 'Not specified' ? ` – ${packageName}` : ''
  }${billingPreference ? ` (${billingPreference})` : ''} – ${name}`;

  const extraTextLines = [
    businessName ? `Business Name       : ${businessName}` : null,
    billingPreference ? `Billing Preference  : ${billingPreference}` : null,
    setupFee ? `One-Time Setup Fee  : ${setupFee}` : null,
    subscriptionAmount ? `Subscription Amount : ${subscriptionAmount}` : null,
    usersCount ? `Number of Users     : ${usersCount}` : null,
  ].filter(Boolean) as string[];

  const textBody = [
    'New Website Enquiry – Skenetic Digital',
    '======================================',
    `Submitted At : ${submittedAt} IST`,
    `Source       : ${source}`,
    '',
    `Customer Name       : ${name}`,
    `Phone Number        : ${phone}`,
    `Email Address       : ${email}`,
    `Selected Service    : ${service}`,
    `Selected Package    : ${packageName}`,
    ...extraTextLines,
    '',
    'Message / Requirements:',
    message,
    '',
    '---',
    'Sent from https://skeneticdigital.com',
  ].join('\n');

  const optionalHtmlRows = [
    businessName
      ? `<tr><td style="padding: 10px 12px; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569;">Business Name</td><td style="padding: 10px 12px; border-bottom: 1px solid #f1f5f9; color: #0f172a;">${escapeHtml(businessName)}</td></tr>`
      : '',
    billingPreference
      ? `<tr><td style="padding: 10px 12px; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569;">Billing Preference</td><td style="padding: 10px 12px; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #0f172a;">${escapeHtml(billingPreference)}</td></tr>`
      : '',
    setupFee
      ? `<tr><td style="padding: 10px 12px; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569;">One-Time Setup Fee</td><td style="padding: 10px 12px; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #0f172a;">${escapeHtml(setupFee)}</td></tr>`
      : '',
    subscriptionAmount
      ? `<tr><td style="padding: 10px 12px; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569;">Subscription Amount</td><td style="padding: 10px 12px; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #1d4ed8;">${escapeHtml(subscriptionAmount)}</td></tr>`
      : '',
    usersCount
      ? `<tr><td style="padding: 10px 12px; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569;">Number of Users</td><td style="padding: 10px 12px; border-bottom: 1px solid #f1f5f9; color: #0f172a;">${escapeHtml(usersCount)}</td></tr>`
      : '',
  ].join('');

  const htmlBody = `
    <div style="font-family: Arial, Helvetica, sans-serif; max-width: 640px; margin: 0 auto; color: #0f172a; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
      <div style="background: #1d4ed8; color: #ffffff; padding: 20px 24px;">
        <h2 style="margin: 0; font-size: 20px;">New Website Enquiry – Skenetic Digital</h2>
        <p style="margin: 6px 0 0; font-size: 13px; opacity: 0.9;">Received on ${escapeHtml(submittedAt)} IST · ${escapeHtml(source)}</p>
      </div>
      <div style="padding: 24px; background: #ffffff;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569; width: 170px;">Customer Name</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f1f5f9; color: #0f172a;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569;">Phone Number</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f1f5f9;">
              <a href="tel:${escapeHtml(phoneClean)}" style="color: #1d4ed8; text-decoration: none; font-weight: 600;">${escapeHtml(phone)}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569;">Email Address</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f1f5f9;">
              <a href="mailto:${escapeHtml(email)}" style="color: #1d4ed8; text-decoration: none;">${escapeHtml(email)}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569;">Selected Service</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #0f172a;">${escapeHtml(service)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569;">Selected Package</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #1d4ed8;">${escapeHtml(packageName)}</td>
          </tr>
          ${optionalHtmlRows}
        </table>
        <div style="margin-top: 20px; padding: 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px;">
          <p style="margin: 0 0 8px; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b;">Message / Requirements</p>
          <p style="margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-wrap; color: #1e293b;">${escapeHtml(message)}</p>
        </div>
      </div>
      <div style="background: #f8fafc; padding: 14px 24px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b;">
        Reply directly to this email to respond to ${escapeHtml(name)} (${escapeHtml(email)}).
      </div>
    </div>
  `;

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"${fromName}" <${smtpUser}>`,
      to: recipientEmail,
      replyTo: `"${name}" <${email}>`,
      subject: subjectLine,
      text: textBody,
      html: htmlBody,
    });

    return {
      status: 200,
      body: {
        ok: true,
        message:
          'Thank you! Your enquiry has been sent to our team at skeneticdigital@gmail.com. We will get back to you shortly.',
      },
    };
  } catch (err) {
    console.error('[api/enquiry] Email send error:', err);
    return {
      status: 500,
      body: {
        ok: false,
        code: 'EMAIL_SEND_FAILED',
        error:
          'We could not deliver your enquiry via email right now. Please try again shortly or reach us directly on WhatsApp (+91 9080917850).',
      },
    };
  }
}

async function readJsonBody(req: IncomingMessage & { body?: unknown }): Promise<EnquiryPayload> {
  if (req.body && typeof req.body === 'object') {
    return req.body as EnquiryPayload;
  }
  if (typeof req.body === 'string') {
    return JSON.parse(req.body) as EnquiryPayload;
  }

  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => chunks.push(chunk));
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? (JSON.parse(raw) as EnquiryPayload) : {});
      } catch (parseErr) {
        reject(parseErr);
      }
    });
    req.on('error', reject);
  });
}

export default async function handler(
  req: IncomingMessage & { body?: unknown },
  res: ServerResponse
): Promise<void> {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.end(JSON.stringify({ ok: false, error: 'Method Not Allowed. Use POST.' }));
    return;
  }

  let payload: EnquiryPayload;
  try {
    payload = await readJsonBody(req);
  } catch {
    res.statusCode = 400;
    res.end(JSON.stringify({ ok: false, error: 'Invalid JSON request payload.' }));
    return;
  }

  const result = await processEnquiry(payload);
  res.statusCode = result.status;
  res.end(JSON.stringify(result.body));
}
