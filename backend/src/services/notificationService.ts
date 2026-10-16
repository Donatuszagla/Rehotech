import nodemailer from 'nodemailer';

export interface SmsResult {
  success: boolean;
  message: string;
  providerResponse?: any;
}

export interface EmailResult {
  success: boolean;
  message: string;
  providerResponse?: any;
}

/**
 * Format a phone number into Ghana standard international format (233XXXXXXXXX)
 */
export function formatGhanaPhoneNumber(rawPhone: string): string {
  if (!rawPhone) return '';
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.startsWith('233') && digits.length === 12) {
    return digits;
  }
  if (digits.startsWith('0') && digits.length === 10) {
    return `233${digits.slice(1)}`;
  }
  if (digits.length === 9) {
    return `233${digits}`;
  }
  return digits;
}

/**
 * Send SMS notification via Arkesel Ghana SMS API
 */
export async function sendArkeselSms({
  recipientPhone,
  message,
}: {
  recipientPhone: string;
  message: string;
}): Promise<SmsResult> {
  const apiKey = (process.env.SMS_API_KEY || '').trim();
  const senderId = (process.env.SMS_SENDER_ID || 'REHOTECH').trim();
  const formattedPhone = formatGhanaPhoneNumber(recipientPhone);

  if (!formattedPhone) {
    return {
      success: false,
      message: 'Invalid or missing phone number.',
    };
  }

  if (!apiKey) {
    console.warn('[Notification Service] SMS_API_KEY is not configured in backend/.env.');
    return {
      success: false,
      message: 'SMS_API_KEY not configured in backend/.env',
    };
  }

  console.log(`[Arkesel SMS] Attempting dispatch to ${formattedPhone} via sender "${senderId}"...`);

  // Try Arkesel V2 API first
  try {
    const v2Res = await fetch('https://sms.arkesel.com/api/v2/sms/send', {
      method: 'POST',
      headers: {
        'api-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        sender: senderId,
        message,
        recipients: [formattedPhone],
      }),
    });

    const v2Data = (await v2Res.json().catch(() => null)) as any;
    console.log('[Arkesel SMS v2 response]:', v2Data);

    if (v2Data && (v2Data.status === 'success' || v2Data.code === 200 || v2Data.code === '100')) {
      return {
        success: true,
        message: `SMS dispatched successfully to ${formattedPhone}`,
        providerResponse: v2Data,
      };
    }

    // If v2 returned error, try v1 fallback
    console.warn(`[Arkesel SMS v2 notice]: ${v2Data?.message || 'v2 failed'}, trying v1 endpoint...`);
    const v1Url = `https://sms.arkesel.com/sms/api?action=send-sms&api_key=${encodeURIComponent(apiKey)}&to=${encodeURIComponent(formattedPhone)}&from=${encodeURIComponent(senderId)}&sms=${encodeURIComponent(message)}`;
    
    const v1Res = await fetch(v1Url);
    const v1Text = await v1Res.text();
    console.log('[Arkesel SMS v1 response]:', v1Text);

    let parsedV1: any = null;
    try {
      parsedV1 = JSON.parse(v1Text);
    } catch {
      parsedV1 = { raw: v1Text };
    }

    if (parsedV1?.code === '100' || parsedV1?.status === 'success' || (typeof v1Text === 'string' && v1Text.includes('"code":"100"'))) {
      return {
        success: true,
        message: `SMS dispatched successfully via Arkesel v1 to ${formattedPhone}`,
        providerResponse: parsedV1,
      };
    }

    return {
      success: false,
      message: `Arkesel dispatch notice: ${v2Data?.message || parsedV1?.message || v1Text}`,
      providerResponse: { v2: v2Data, v1: parsedV1 },
    };
  } catch (err: any) {
    console.error('[Arkesel SMS Network Error]:', err);
    return {
      success: false,
      message: `Arkesel network communication error: ${err?.message || err}`,
    };
  }
}

/**
 * Send Welcome & Credentials Email via SMTP (Nodemailer)
 */
export async function sendConfirmationEmail({
  recipientEmail,
  studentName,
  studentId,
  tempPin,
  referenceCode,
  paystackRef,
  courseName,
  amountPaid,
}: {
  recipientEmail: string;
  studentName: string;
  studentId: string;
  tempPin: string;
  referenceCode: string;
  paystackRef: string;
  courseName?: string;
  amountPaid?: number;
}): Promise<EmailResult> {
  if (!recipientEmail || !recipientEmail.includes('@')) {
    return {
      success: false,
      message: 'Invalid or missing recipient email address.',
    };
  }

  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = parseInt(process.env.SMTP_PORT || '587', 10);
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const emailFrom = process.env.EMAIL_FROM || `"Rehotech Ghana" <${smtpUser || 'info@rehotechgh.com'}>`;

  if (!smtpHost || !smtpUser || !smtpPass) {
    console.warn('[Notification Service] SMTP credentials not fully configured in backend/.env (SMTP_HOST, SMTP_USER, SMTP_PASS).');
    return {
      success: false,
      message: 'Email gateway not yet configured in backend/.env (requires SMTP_HOST, SMTP_USER, SMTP_PASS)',
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const portalUrl = 'https://rehotechghana.netlify.app/driving-school/portal';

    const htmlContent = `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden; background-color: #ffffff;">
        <div style="background-color: #1d4ed8; padding: 24px; text-align: center; color: #ffffff;">
          <h1 style="margin: 0; font-size: 22px; font-weight: bold; letter-spacing: 0.5px;">REHOTECH GHANA LIMITED</h1>
          <p style="margin: 6px 0 0 0; font-size: 13px; opacity: 0.9;">Professional Driving School & Transport Solutions</p>
        </div>

        <div style="padding: 24px 28px; color: #1f2937;">
          <h2 style="font-size: 18px; color: #111827; margin-top: 0;">Payment Confirmed & Account Activated!</h2>
          <p style="font-size: 14px; line-height: 1.6; color: #4b5563;">
            Dear <strong>${studentName}</strong>,<br/>
            Thank you for registering with Rehotech Driving School. Your tuition payment has been verified successfully via Paystack.
          </p>

          <div style="background-color: #f3f4f6; border-left: 4px solid #1d4ed8; padding: 16px; margin: 20px 0; border-radius: 4px;">
            <h3 style="margin: 0 0 12px 0; font-size: 14px; color: #1f2937; text-transform: uppercase; letter-spacing: 0.5px;">Your Student Portal Credentials</h3>
            <table style="width: 100%; font-size: 13px; border-collapse: collapse;">
              <tr>
                <td style="padding: 4px 0; color: #6b7280; width: 40%;">Student ID:</td>
                <td style="padding: 4px 0; font-weight: bold; color: #1d4ed8; font-family: monospace; font-size: 15px;">${studentId}</td>
              </tr>
              <tr>
                <td style="padding: 4px 0; color: #6b7280;">Temporary Access PIN:</td>
                <td style="padding: 4px 0; font-weight: bold; color: #111827; font-family: monospace; font-size: 15px;">${tempPin}</td>
              </tr>
              <tr>
                <td style="padding: 4px 0; color: #6b7280;">Payment Reference:</td>
                <td style="padding: 4px 0; color: #4b5563; font-family: monospace;">${paystackRef}</td>
              </tr>
              <tr>
                <td style="padding: 4px 0; color: #6b7280;">Enrolled Course:</td>
                <td style="padding: 4px 0; font-weight: 500; color: #111827;">${courseName || 'Comprehensive Driving Training'}</td>
              </tr>
              ${amountPaid ? `
              <tr>
                <td style="padding: 4px 0; color: #6b7280;">Amount Paid:</td>
                <td style="padding: 4px 0; font-weight: bold; color: #047857;">GH₵ ${amountPaid.toLocaleString()}</td>
              </tr>` : ''}
            </table>
          </div>

          <div style="text-align: center; margin: 28px 0;">
            <a href="${portalUrl}?studentId=${encodeURIComponent(studentId)}" style="background-color: #1d4ed8; color: #ffffff; text-decoration: none; padding: 12px 28px; font-weight: 600; font-size: 14px; border-radius: 6px; display: inline-block;">
              Access Student Portal
            </a>
          </div>

          <p style="font-size: 12px; line-height: 1.5; color: #6b7280; border-top: 1px solid #e5e7eb; padding-top: 16px;">
            Need assistance or wish to book your first practical driving session? Call our admissions desk on <strong>024 374 4631</strong> or WhatsApp <strong>+233 24 374 4631</strong>.
          </p>
        </div>

        <div style="background-color: #f9fafb; padding: 14px 24px; text-align: center; font-size: 11px; color: #9ca3af; border-top: 1px solid #f3f4f6;">
          © ${new Date().getFullYear()} Rehotech Ghana Limited. Kumasi & Accra, Ghana. All rights reserved.
        </div>
      </div>
    `;

    const info = await transporter.sendMail({
      from: emailFrom,
      to: recipientEmail,
      subject: `Rehotech Driving School: Payment Confirmed & Student Portal Credentials (${studentId})`,
      text: `Welcome to Rehotech Driving School, ${studentName}! Your payment (${paystackRef}) is confirmed. Student ID: ${studentId}, Access PIN: ${tempPin}. Login at: ${portalUrl}`,
      html: htmlContent,
    });

    console.log('[Email Service] Confirmation email sent:', info.messageId);
    return {
      success: true,
      message: `Email sent to ${recipientEmail}`,
      providerResponse: info,
    };
  } catch (err: any) {
    console.error('[Email Service Error]:', err);
    return {
      success: false,
      message: `Email sending failed: ${err?.message || err}`,
    };
  }
}
