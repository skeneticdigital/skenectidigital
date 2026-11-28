import type { IncomingMessage, ServerResponse } from 'node:http';
import nodemailer from 'nodemailer';

export interface InternshipPayload {
  fullName?: string;
  email?: string;
  phone?: string;
  whatsapp?: string;
  collegeName?: string;
  degree?: string;
  currentYear?: string;
  city?: string;
  domain?: string;
  duration?: string;
  skills?: string;
  portfolioUrl?: string;
  reason?: string;
  agreeToTerms?: boolean;
  /** Base64-encoded resume file */
  resumeBase64?: string;
  resumeFileName?: string;
  resumeFileType?: string;
  /** Honeypot field for bot protection */
  website?: string;
}

export interface InternshipResult {
  status: number;
  body: {
    ok: boolean;
    applicationId?: string;
    message?: string;
    error?: string;
    code?: string;
    fieldErrors?: Record<string, string>;
  };
}

const DEFAULT_RECIPIENT = 'skeneticdigital@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const VALID_DOMAINS = [
  'Website Development',
  'WordPress Development',
  'MERN Stack Development',
  'MEAN Stack Development',
  'Digital Marketing',
  'SEO',
  'SEO (Search Engine Optimization)',
] as const;

export const VALID_DURATIONS = [
  '15 Days',
  '30 Days',
  '45 Days',
  '3 Months',
  '6 Months',
  '9 Months',
] as const;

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

export function validateInternship(payload: InternshipPayload): {
  valid: boolean;
  data?: {
    applicationId: string;
    fullName: string;
    email: string;
    phone: string;
    whatsapp: string;
    collegeName: string;
    degree: string;
    currentYear: string;
    city: string;
    domain: string;
    duration: string;
    skills: string;
    portfolioUrl: string;
    reason: string;
    resumeBuffer?: Buffer;
    resumeFileName?: string;
    resumeFileType?: string;
  };
  fieldErrors?: Record<string, string>;
} {
  const fullName = cleanString(payload.fullName, 120);
  const email = cleanString(payload.email, 160);
  const phone = cleanString(payload.phone, 30);
  const whatsapp = cleanString(payload.whatsapp, 30);
  const collegeName = cleanString(payload.collegeName, 200);
  const degree = cleanString(payload.degree, 120);
  const currentYear = cleanString(payload.currentYear, 60);
  const city = cleanString(payload.city, 100);
  const domain = cleanString(payload.domain, 100);
  const duration = cleanString(payload.duration, 60);
  const skills = cleanString(payload.skills, 1000);
  const portfolioUrl = cleanString(payload.portfolioUrl, 300);
  const reason = cleanString(payload.reason, 2000);

  const fieldErrors: Record<string, string> = {};

  if (!fullName || fullName.length < 2) {
    fieldErrors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    fieldErrors.email = 'Please provide a valid email address.';
  }

  const phoneDigits = phone.replace(/\D/g, '');
  if (!phone || phoneDigits.length < 8 || phoneDigits.length > 15) {
    fieldErrors.phone = 'Please enter a valid mobile number (8 to 15 digits).';
  }

  if (!collegeName || collegeName.length < 2) {
    fieldErrors.collegeName = 'Please enter your college or university name.';
  }

  if (!degree || degree.length < 2) {
    fieldErrors.degree = 'Please enter your degree or course.';
  }

  if (!currentYear) {
    fieldErrors.currentYear = 'Please select your current year of study.';
  }

  if (!city || city.length < 2) {
    fieldErrors.city = 'Please enter your city.';
  }

  if (!domain || !VALID_DOMAINS.includes(domain as any)) {
    fieldErrors.domain = 'Please select a valid internship domain.';
  }

  if (!duration || !VALID_DURATIONS.includes(duration as any)) {
    fieldErrors.duration = 'Please select a valid internship duration.';
  }

  if (!payload.agreeToTerms) {
    fieldErrors.agreeToTerms = 'You must agree to the application terms to proceed.';
  }

  // Resume validation
  if (!payload.resumeBase64 || !payload.resumeFileName) {
    fieldErrors.resume = 'Please upload your resume (PDF or DOC/DOCX).';
  } else {
    const ext = payload.resumeFileName.split('.').pop()?.toLowerCase();
    if (!ext || !['pdf', 'doc', 'docx'].includes(ext)) {
      fieldErrors.resume = 'Only PDF and DOC/DOCX file formats are allowed.';
    }
  }

  let resumeBuffer: Buffer | undefined;
  if (payload.resumeBase64 && !fieldErrors.resume) {
    try {
      const base64Data = payload.resumeBase64.replace(/^data:[^;]+;base64,/, '');
      resumeBuffer = Buffer.from(base64Data, 'base64');
      // 5 MB limit
      if (resumeBuffer.length > 5 * 1024 * 1024) {
        fieldErrors.resume = 'File size exceeds 5 MB. Please upload a smaller resume file.';
      }
    } catch {
      fieldErrors.resume = 'Failed to process resume file. Please re-upload.';
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { valid: false, fieldErrors };
  }

  const randSuffix = Math.floor(1000 + Math.random() * 9000);
  const applicationId = `SK-INT-${Date.now().toString().slice(-6)}-${randSuffix}`;

  return {
    valid: true,
    data: {
      applicationId,
      fullName,
      email,
      phone,
      whatsapp: whatsapp || phone,
      collegeName,
      degree,
      currentYear,
      city,
      domain,
      duration,
      skills,
      portfolioUrl,
      reason,
      resumeBuffer,
      resumeFileName: payload.resumeFileName,
      resumeFileType: payload.resumeFileType || 'application/pdf',
    },
  };
}

export async function processInternship(payload: InternshipPayload): Promise<InternshipResult> {
  // Silently ignore bots filling honeypot
  if (payload.website && payload.website.trim().length > 0) {
    return {
      status: 200,
      body: {
        ok: true,
        applicationId: 'SK-INT-HONEYPOT',
        message: 'Your internship application has been received.',
      },
    };
  }

  const validation = validateInternship(payload);
  if (!validation.valid || !validation.data) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Please correct the highlighted errors and try again.',
        fieldErrors: validation.fieldErrors,
      },
    };
  }

  const data = validation.data;
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const smtpSecure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE.toLowerCase() === 'true'
      : smtpPort === 465;
  const recipientEmail = process.env.ENQUIRY_TO_EMAIL?.trim() || DEFAULT_RECIPIENT;
  const fromName = process.env.SMTP_FROM_NAME?.trim() || 'Skenetic Digital Careers';

  if (!smtpUser || !smtpPass) {
    console.warn(
      `[internship] SMTP credentials missing. Application logged for ${data.fullName} (${data.domain}, ID: ${data.applicationId})`
    );
    return {
      status: 200,
      body: {
        ok: true,
        applicationId: data.applicationId,
        message: 'Your internship application has been submitted successfully!',
      },
    };
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
    tls: {
      rejectUnauthorized: false,
    },
  });

  const submittedAt = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'full',
    timeStyle: 'medium',
  });

  // Admin notification email
  const adminSubject = `New Internship Application – [${data.domain}] – [${data.fullName}]`;
  const adminHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>New Internship Application</title>
</head>
<body style="margin:0;padding:24px;background:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:680px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 12px rgba(15,23,42,0.08);border:1px solid #e2e8f0;">
    <!-- Header -->
    <tr>
      <td style="padding:28px 32px;background:linear-gradient(135deg,#1e40af,#3b82f6);color:#ffffff;">
        <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#93c5fd;">Skenetic Digital · Careers &amp; Internship</p>
        <h1 style="margin:8px 0 4px 0;font-size:24px;font-weight:800;color:#ffffff;line-height:1.2;">New Internship Application</h1>
        <p style="margin:0;font-size:14px;color:#dbeafe;">Application ID: <strong style="color:#ffffff;">${escapeHtml(data.applicationId)}</strong></p>
      </td>
    </tr>

    <!-- Summary Pill -->
    <tr>
      <td style="padding:20px 32px 0 32px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;border-radius:12px;border:1px solid #e2e8f0;padding:16px;">
          <tr>
            <td style="padding:4px 8px;font-size:13px;color:#475569;">Domain: <strong style="color:#1e40af;font-size:15px;">${escapeHtml(data.domain)}</strong></td>
            <td style="padding:4px 8px;font-size:13px;color:#475569;">Duration: <strong style="color:#0f172a;font-size:15px;">${escapeHtml(data.duration)}</strong></td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Body Details -->
    <tr>
      <td style="padding:24px 32px;">
        <h3 style="margin:0 0 14px 0;font-size:15px;font-weight:700;color:#1e293b;text-transform:uppercase;letter-spacing:0.5px;border-bottom:2px solid #e2e8f0;padding-bottom:6px;">Applicant Information</h3>
        <table role="presentation" width="100%" cellpadding="6" cellspacing="0" style="font-size:14px;">
          <tr>
            <td width="35%" style="color:#64748b;font-weight:600;">Full Name:</td>
            <td style="color:#0f172a;font-weight:700;">${escapeHtml(data.fullName)}</td>
          </tr>
          <tr>
            <td style="color:#64748b;font-weight:600;">Email Address:</td>
            <td><a href="mailto:${escapeHtml(data.email)}" style="color:#2563eb;text-decoration:none;font-weight:600;">${escapeHtml(data.email)}</a></td>
          </tr>
          <tr>
            <td style="color:#64748b;font-weight:600;">Mobile Number:</td>
            <td><a href="tel:${escapeHtml(data.phone)}" style="color:#2563eb;text-decoration:none;font-weight:600;">${escapeHtml(data.phone)}</a></td>
          </tr>
          <tr>
            <td style="color:#64748b;font-weight:600;">WhatsApp Number:</td>
            <td><a href="https://wa.me/${encodeURIComponent(data.whatsapp.replace(/\D/g, ''))}" style="color:#16a34a;text-decoration:none;font-weight:600;">${escapeHtml(data.whatsapp)}</a></td>
          </tr>
          <tr>
            <td style="color:#64748b;font-weight:600;">City / Location:</td>
            <td style="color:#0f172a;">${escapeHtml(data.city)}</td>
          </tr>
        </table>

        <h3 style="margin:24px 0 14px 0;font-size:15px;font-weight:700;color:#1e293b;text-transform:uppercase;letter-spacing:0.5px;border-bottom:2px solid #e2e8f0;padding-bottom:6px;">Academic Details</h3>
        <table role="presentation" width="100%" cellpadding="6" cellspacing="0" style="font-size:14px;">
          <tr>
            <td width="35%" style="color:#64748b;font-weight:600;">College / University:</td>
            <td style="color:#0f172a;font-weight:600;">${escapeHtml(data.collegeName)}</td>
          </tr>
          <tr>
            <td style="color:#64748b;font-weight:600;">Degree / Course:</td>
            <td style="color:#0f172a;">${escapeHtml(data.degree)}</td>
          </tr>
          <tr>
            <td style="color:#64748b;font-weight:600;">Current Year of Study:</td>
            <td style="color:#0f172a;">${escapeHtml(data.currentYear)}</td>
          </tr>
        </table>

        ${data.skills ? `
        <h3 style="margin:24px 0 10px 0;font-size:15px;font-weight:700;color:#1e293b;text-transform:uppercase;letter-spacing:0.5px;border-bottom:2px solid #e2e8f0;padding-bottom:6px;">Technical Skills</h3>
        <p style="margin:0;font-size:14px;color:#334155;background:#f8fafc;padding:12px 14px;border-radius:8px;border:1px solid #e2e8f0;">${escapeHtml(data.skills)}</p>
        ` : ''}

        ${data.portfolioUrl ? `
        <h3 style="margin:24px 0 10px 0;font-size:15px;font-weight:700;color:#1e293b;text-transform:uppercase;letter-spacing:0.5px;border-bottom:2px solid #e2e8f0;padding-bottom:6px;">Portfolio / GitHub / LinkedIn</h3>
        <p style="margin:0;font-size:14px;"><a href="${escapeHtml(data.portfolioUrl)}" target="_blank" style="color:#2563eb;text-decoration:none;word-break:break-all;">${escapeHtml(data.portfolioUrl)}</a></p>
        ` : ''}

        ${data.reason ? `
        <h3 style="margin:24px 0 10px 0;font-size:15px;font-weight:700;color:#1e293b;text-transform:uppercase;letter-spacing:0.5px;border-bottom:2px solid #e2e8f0;padding-bottom:6px;">Reason for Joining</h3>
        <p style="margin:0;font-size:14px;color:#334155;background:#f8fafc;padding:12px 14px;border-radius:8px;border:1px solid #e2e8f0;white-space:pre-wrap;">${escapeHtml(data.reason)}</p>
        ` : ''}

        <div style="margin-top:24px;padding:14px 18px;background:#ecfdf5;border:1px solid #a7f3d0;border-radius:10px;font-size:13px;color:#065f46;">
          📎 <strong>Resume Attached:</strong> ${escapeHtml(data.resumeFileName || 'resume.pdf')} (${data.resumeBuffer ? (data.resumeBuffer.length / 1024).toFixed(1) + ' KB' : 'Available'})
        </div>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="padding:20px 32px;background:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;text-align:center;">
        <p style="margin:0 0 4px 0;">Submitted on: <strong>${submittedAt} (IST)</strong></p>
        <p style="margin:0;">Reply directly to this email to contact the applicant: <a href="mailto:${escapeHtml(data.email)}" style="color:#2563eb;">${escapeHtml(data.email)}</a></p>
      </td>
    </tr>
  </table>
</body>
</html>
`;

  // Applicant confirmation email
  const applicantSubject = `Application Received: Skenetic Digital Internship [${data.domain}] – ${data.applicationId}`;
  const applicantHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Application Received</title>
</head>
<body style="margin:0;padding:24px;background:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 12px rgba(15,23,42,0.08);border:1px solid #e2e8f0;">
    <tr>
      <td style="padding:28px 32px;background:linear-gradient(135deg,#1e40af,#3b82f6);color:#ffffff;text-align:center;">
        <h1 style="margin:0 0 6px 0;font-size:24px;font-weight:800;color:#ffffff;">Application Received!</h1>
        <p style="margin:0;font-size:14px;color:#dbeafe;">Thank you for applying to Skenetic Digital</p>
      </td>
    </tr>
    <tr>
      <td style="padding:28px 32px;">
        <p style="margin:0 0 16px 0;font-size:15px;line-height:1.6;color:#334155;">
          Dear <strong>${escapeHtml(data.fullName)}</strong>,
        </p>
        <p style="margin:0 0 16px 0;font-size:14px;line-height:1.6;color:#334155;">
          We have successfully received your internship application for the <strong>${escapeHtml(data.domain)}</strong> program (Duration: <strong>${escapeHtml(data.duration)}</strong>).
        </p>
        
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:18px;margin:20px 0;">
          <p style="margin:0 0 8px 0;font-size:13px;color:#64748b;">Your Reference Application ID:</p>
          <p style="margin:0;font-size:18px;font-weight:800;color:#1e40af;letter-spacing:0.5px;">${escapeHtml(data.applicationId)}</p>
        </div>

        <h3 style="margin:24px 0 12px 0;font-size:15px;font-weight:700;color:#0f172a;">What Happens Next?</h3>
        <ol style="margin:0 0 20px 0;padding-left:20px;font-size:13px;line-height:1.7;color:#475569;">
          <li><strong>Review:</strong> Our technical team is reviewing your profile and resume.</li>
          <li><strong>Shortlisting:</strong> Shortlisted candidates will be contacted via registered email or WhatsApp.</li>
          <li><strong>Discussion &amp; Onboarding:</strong> We will provide orientation, schedule details, and learning paths.</li>
        </ol>

        <p style="margin:20px 0 0 0;font-size:13px;line-height:1.6;color:#64748b;">
          If you have any questions, feel free to reply to this email or reach us on WhatsApp at <strong>+91 9080917850</strong>.
        </p>
      </td>
    </tr>
    <tr>
      <td style="padding:20px 32px;background:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;text-align:center;">
        <p style="margin:0 0 4px 0;font-weight:700;color:#334155;">Skenetic Digital</p>
        <p style="margin:0;">137/24 Bhagavathi Bhavanam, SBI Opposite, Srivilliputtur – 626125</p>
        <p style="margin:4px 0 0 0;"><a href="https://skeneticdigital.com" style="color:#2563eb;text-decoration:none;">skeneticdigital.com</a></p>
      </td>
    </tr>
  </table>
</body>
</html>
`;

  const attachments: Array<{ filename: string; content: Buffer; contentType?: string }> = [];
  if (data.resumeBuffer && data.resumeFileName) {
    attachments.push({
      filename: data.resumeFileName,
      content: data.resumeBuffer,
      contentType: data.resumeFileType,
    });
  }

  try {
    // 1. Send admin notification with attached resume
    await transporter.sendMail({
      from: `"${fromName}" <${smtpUser}>`,
      to: recipientEmail,
      replyTo: data.email,
      subject: adminSubject,
      html: adminHtml,
      attachments,
    });

    // 2. Send applicant confirmation email (without resume attachment)
    try {
      await transporter.sendMail({
        from: `"${fromName}" <${smtpUser}>`,
        to: data.email,
        replyTo: recipientEmail,
        subject: applicantSubject,
        html: applicantHtml,
      });
    } catch (confErr) {
      console.warn('[internship] Applicant confirmation email failed to send:', confErr);
    }

    return {
      status: 200,
      body: {
        ok: true,
        applicationId: data.applicationId,
        message: 'Your internship application has been submitted successfully!',
      },
    };
  } catch (err: any) {
    console.error('[internship] Email dispatch failed:', err);
    return {
      status: 500,
      body: {
        ok: false,
        code: 'EMAIL_SEND_FAILED',
        error: 'Unable to deliver your application at this moment. Please reach out via WhatsApp at +91 9080917850.',
      },
    };
  }
}

/** Vercel Serverless Function Handler */
export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ ok: false, error: 'Method Not Allowed' }));
    return;
  }

  try {
    const chunks: Buffer[] = [];
    for await (const chunk of req) {
      chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
    }
    const rawBody = Buffer.concat(chunks).toString('utf8');
    const payload: InternshipPayload = JSON.parse(rawBody || '{}');

    const result = await processInternship(payload);

    res.statusCode = result.status;
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.end(JSON.stringify(result.body));
  } catch (err: any) {
    console.error('[internship-handler] Unexpected error:', err);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(
      JSON.stringify({
        ok: false,
        error: 'An unexpected error occurred while processing your application.',
      })
    );
  }
}
