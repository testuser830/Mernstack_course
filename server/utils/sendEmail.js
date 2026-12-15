const nodemailer = require('nodemailer');

const sendMatchEmail = async (toEmail, partnerName) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS || !toEmail) {
    // Graceful no-op when SMTP credentials are not configured in local dev
    return { skipped: true };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: Number(process.env.EMAIL_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: `"MERNApp" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: "It's a New Match!",
    html: `<h2>You matched with ${partnerName}!</h2><p>Open MERNApp now to start chatting.</p>`,
  });

  return { sent: true };
};

module.exports = { sendMatchEmail };
