import nodemailer from 'nodemailer';

function smtpIsConfigured() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_PORT &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.ENQUIRY_RECEIVER_EMAIL,
  );
}

export async function sendEnquiryEmail(enquiry) {
  if (!smtpIsConfigured()) {
    const error = new Error('Email delivery is not configured. Set SMTP credentials and ENQUIRY_RECEIVER_EMAIL.');
    error.statusCode = 503;
    throw error;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  const lines = [
    `Name: ${enquiry.name}`,
    `Company: ${enquiry.company}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone || 'Not provided'}`,
    `Product / Compound: ${enquiry.product}`,
    '',
    'Enquiry:',
    enquiry.notes || 'Not provided',
  ];

  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: process.env.ENQUIRY_RECEIVER_EMAIL,
    replyTo: enquiry.email,
    subject: `Website enquiry from ${enquiry.name}`,
    text: lines.join('\n'),
  });
}
