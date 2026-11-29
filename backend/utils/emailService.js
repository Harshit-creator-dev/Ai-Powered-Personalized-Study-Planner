const nodemailer = require('nodemailer');

// Configure Nodemailer transporter using Gmail
const createTransporter = () => {
  const user = process.env.SMTP_USER || 'harshitverma272005@gmail.com';
  // Gmail app passwords are 16 letters usually displayed with spaces
  const pass = (process.env.SMTP_PASS || 'ftiq wjsg gxbj hmnn').replace(/\s+/g, '');

  return nodemailer.createTransport({
    service: 'gmail',
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    secure: false, // true for 465, false for other ports
    auth: {
      user,
      pass,
    },
  });
};

/**
 * Send an OTP verification email to user
 * @param {string} toEmail
 * @param {string} otp
 * @param {string} userName
 */
const sendOtpEmail = async (toEmail, otp, userName = 'Student') => {
  const transporter = createTransporter();

  const mailOptions = {
    from: `"InfiCreator Saarni AI" <${process.env.SMTP_USER || 'harshitverma272005@gmail.com'}>`,
    to: toEmail,
    subject: `Your InfiCreator Verification OTP: ${otp}`,
    text: `Hello ${userName},\n\nYour One-Time Password (OTP) for InfiCreator registration is: ${otp}\n\nThis OTP is valid for 10 minutes. Please enter it to verify your account.\n\nIf you did not request this, please ignore this email.\n\nBest regards,\nInfiCreator Team`,
    html: `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">
        <div style="text-align: center; margin-bottom: 24px;">
          <h2 style="color: #4f46e5; margin: 0; font-size: 24px;">InfiCreator | Saarni AI</h2>
          <p style="color: #64748b; font-size: 14px; margin-top: 4px;">Smart Study Plan Generator</p>
        </div>
        <div style="background-color: #f8fafc; border-radius: 8px; padding: 20px; text-align: center; margin-bottom: 20px;">
          <p style="color: #334155; font-size: 15px; margin: 0 0 12px 0;">Hello <strong>${userName}</strong>,</p>
          <p style="color: #64748b; font-size: 14px; margin: 0 0 16px 0;">Thank you for registering. Use the code below to complete your email verification:</p>
          <div style="font-size: 32px; font-weight: 800; letter-spacing: 6px; color: #4f46e5; background: #eef2ff; padding: 12px 24px; border-radius: 8px; display: inline-block; border: 1px dashed #6366f1;">
            ${otp}
          </div>
          <p style="color: #94a3b8; font-size: 12px; margin-top: 14px;">Valid for 10 minutes. Do not share this code with anyone.</p>
        </div>
        <p style="color: #94a3b8; font-size: 12px; text-align: center; margin: 0;">
          If you did not create an account on InfiCreator, you can safely ignore this email.
        </p>
      </div>
    `,
  };

  return await transporter.sendMail(mailOptions);
};

module.exports = {
  sendOtpEmail,
};
