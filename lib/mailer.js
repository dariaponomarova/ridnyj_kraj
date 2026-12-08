import nodemailer from 'nodemailer';

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, MAIL_TO } = process.env;

const from = SMTP_FROM || SMTP_USER;
const port = Number(SMTP_PORT) || 465;

const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port,
  secure: port === 465,
  auth: { user: SMTP_USER, pass: SMTP_PASS },
});

export async function sendMail({ subject, text, replyTo }) {
  const message = {
    from: `"Сайт «Рідний край»" <${from}>`,
    to: MAIL_TO || from,
    subject,
    text,
    replyTo,
  };

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.log('SMTP не налаштовано, лист не надіслано:\n', message);
    return;
  }

  await transporter.sendMail(message);
}
