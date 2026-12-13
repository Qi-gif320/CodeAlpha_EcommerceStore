const nodemailer = require('nodemailer');

module.exports = async ({ to, subject, text }) => {
  // Agar email setup nahi hai to link terminal mein print kar do
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log('\n--- EMAIL NOT CONFIGURED, PRINTING INSTEAD ---');
    console.log('To:', to);
    console.log(text);
    console.log('----------------------------------------------\n');
    return;
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });

  await transporter.sendMail({
    from: `"Aurelle" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    text,
  });
};