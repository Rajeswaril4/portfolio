interface VercelReq {
  method?: string;
  body?: {
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
  };
}

interface VercelRes {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => {
    json: (payload: unknown) => void;
    end: () => void;
  };
}

const RECIPIENT_EMAIL = 'jnrajeswari2004@gmail.com';

function validatePayload(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const errors: Record<string, string> = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedSubject = input.subject.trim();
  const trimmedMessage = input.message.trim();

  if (!trimmedName) errors.name = 'Please enter your full name.';
  else if (trimmedName.length < 2) errors.name = 'Name must be at least 2 characters.';

  if (!trimmedEmail) errors.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!trimmedSubject) errors.subject = 'Please specify a subject for your inquiry.';
  else if (trimmedSubject.length < 3) errors.subject = 'Subject must be at least 3 characters.';

  if (!trimmedMessage) errors.message = 'Please enter a message.';
  else if (trimmedMessage.length < 10) {
    errors.message = 'Message must be at least 10 characters long.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export default async function handler(req: VercelReq, res: VercelRes) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({
      ok: false,
      error: 'Method not allowed. Use POST.',
    });
  }

  const body = req.body ?? {};
  const name = String(body.name ?? '');
  const email = String(body.email ?? '');
  const subject = String(body.subject ?? '');
  const message = String(body.message ?? '');

  const validation = validatePayload({ name, email, subject, message });
  if (!validation.valid) {
    return res.status(400).json({
      ok: false,
      error: 'Validation failed. Please check the highlighted fields.',
      fieldErrors: validation.errors,
    });
  }

  const inquiry = {
    id: `INQ-${Date.now().toString(36).toUpperCase()}`,
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
    createdAt: new Date().toISOString(),
    recipientEmail: RECIPIENT_EMAIL,
  };

  let emailSentViaResend = false;
  const resendKey = typeof process !== 'undefined' ? process.env?.RESEND_API_KEY : undefined;
  if (resendKey) {
    try {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Portfolio Contact <onboarding@resend.dev>',
          to: [RECIPIENT_EMAIL],
          reply_to: inquiry.email,
          subject: `[Portfolio Message] ${inquiry.subject}`,
          text: `New message from ${inquiry.name} (${inquiry.email})\n\nSubject: ${inquiry.subject}\n\n${inquiry.message}\n\nReference: ${inquiry.id}`,
        }),
      });
      emailSentViaResend = resendRes.ok;
    } catch {
      emailSentViaResend = false;
    }
  }

  return res.status(201).json({
    ok: true,
    inquiry,
    emailSent: emailSentViaResend,
    deliveryMessage: `Inquiry ${inquiry.id} recorded and routed for Penumalle Jaya Naga Rajeswari (${RECIPIENT_EMAIL}).`,
  });
}
