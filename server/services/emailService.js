import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_EMAIL,
    pass: process.env.SMTP_PASSWORD
  }
});

export const sendOtpEmail = async (email, otp) => {
  try {
    const mailOptions = {
      from: `"Voluntra Support" <${process.env.SMTP_EMAIL}>`,
      to: email,
      subject: 'Your Voluntra OTP Code',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
          <h2 style="color: #F2547A;">Welcome to Voluntra!</h2>
          <p>Please use the following 6-digit OTP code to complete your registration:</p>
          <h1 style="font-size: 36px; letter-spacing: 5px; color: #1E293B; background: #FAF9F6; padding: 15px; border-radius: 10px; display: inline-block;">${otp}</h1>
          <p>This code will expire in 5 minutes.</p>
          <p>If you did not request this, please ignore this email.</p>
        </div>
      `
    };
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Email send error:', error);
    return false;
  }
};
