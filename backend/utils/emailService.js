const nodemailer = require('nodemailer');

exports.enviarEmail = async (to, subject, html) => {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    await transporter.sendMail({
      from: `"Floristería" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html
    });

    console.log('📧 Email enviado correctamente');
  } catch (error) {
    console.error('❌ Error enviando email:', error);
  }
};
