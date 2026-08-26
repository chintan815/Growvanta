import nodemailer from 'nodemailer';

const sendEmail = async (options) => {
  try {
    if (!process.env.EMAIL_USER || process.env.EMAIL_USER.includes('example') || process.env.EMAIL_USER.includes('growvanta.com')) {
      console.log('----------------------------------------------------');
      console.log('[NOTIFICATION EMAIL SIMULATION]');
      console.log(`To: ${options.to}`);
      console.log(`Subject: ${options.subject}`);
      console.log(`Message:\n${options.text || options.html}`);
      console.log('----------------------------------------------------');
      return true;
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    const mailOptions = {
      from: `GrowVanta Agency <${process.env.EMAIL_USER}>`,
      to: options.to,
      subject: options.subject,
      text: options.text,
      html: options.html,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`[Email Sent]: ${info.messageId}`);
    return true;
  } catch (error) {
    console.error(`[Email Dispatch Failed]: ${error.message}`);
    return false;
  }
};

export default sendEmail;
