/**
 * Email Configuration with Nodemailer
 * Handles all email sending functionality (verification, password reset, etc.)
 * Includes a friendly development fallback when email credentials are not set.
 */

const nodemailer = require('nodemailer');

const hasCredentials = Boolean(
  process.env.EMAIL_USER && 
  process.env.EMAIL_PASS && 
  process.env.EMAIL_USER.trim() !== '' && 
  process.env.EMAIL_PASS.trim() !== '' &&
  !process.env.EMAIL_USER.includes('your-email@')
);

let transporter = null;

if (hasCredentials) {
  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  transporter.verify((error) => {
    if (error) {
      console.error('⚠️  Email configuration warning (Gmail App Password may be invalid):', error.message);
    } else {
      console.log('✅ Email server connected and ready to send messages');
    }
  });
} else {
  console.log('ℹ️  Email credentials not configured in .env. Running in Development mode: OTPs and links will print here in the console.');
}

/**
 * Send verification email with OTP
 */
const sendVerificationEmail = async (email, username, verificationOTP) => {
  // Always log OTP in console during development
  console.log('\n======================================================');
  console.log(`📧 [VERIFICATION CODE] For: ${username} (${email})`);
  console.log(`🔑 6-Digit OTP: ${verificationOTP}`);
  console.log('⏰ Valid for 5 minutes');
  console.log('======================================================\n');

  if (!hasCredentials || !transporter) {
    return { success: true, devMode: true };
  }

  const mailOptions = {
    from: `"AspirantWire" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: '✅ Verify Your Email - AspirantWire',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #1e40af; color: white; padding: 20px; text-align: center; border-radius: 5px 5px 0 0; }
          .content { background: #f9fafb; padding: 30px; border: 1px solid #e5e7eb; }
          .otp-box { background: #1e40af; color: white; padding: 20px; text-align: center; border-radius: 8px; margin: 20px 0; }
          .otp-code { font-size: 32px; font-weight: bold; letter-spacing: 5px; font-family: monospace; }
          .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Welcome to AspirantWire! 📰</h1>
          </div>
          <div class="content">
            <h2>Hi ${username}! 👋</h2>
            <p>Thank you for registering with AspirantWire. Your verification code is below:</p>
            <div class="otp-box">
              <p style="margin: 0; font-size: 12px; color: #e0e0e0;">Your verification code:</p>
              <div class="otp-code">${verificationOTP}</div>
            </div>
            <p><strong>This code will expire in 5 minutes.</strong></p>
            <p>Enter this code on the verification page to activate your account.</p>
            <p>If you didn't create an account, you can safely ignore this email.</p>
          </div>
          <div class="footer">
            <p>© 2025 AspirantWire. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ Verification email sent to ${email}`);
    return { success: true };
  } catch (error) {
    console.error('❌ Error sending verification email:', error.message);
    // Don't crash registration if email provider fails
    return { success: false, error: error.message };
  }
};

/**
 * Send password reset email
 */
const sendPasswordResetEmail = async (email, username, resetToken) => {
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:3000';
  const resetUrl = `${clientUrl}/reset-password?token=${resetToken}`;

  console.log('\n======================================================');
  console.log(`📧 [PASSWORD RESET] For: ${username} (${email})`);
  console.log(`🔗 Reset Link: ${resetUrl}`);
  console.log('⏰ Valid for 1 hour');
  console.log('======================================================\n');

  if (!hasCredentials || !transporter) {
    return { success: true, devMode: true };
  }

  const mailOptions = {
    from: `"AspirantWire" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: '🔒 Reset Your Password - AspirantWire',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #dc2626; color: white; padding: 20px; text-align: center; border-radius: 5px 5px 0 0; }
          .content { background: #f9fafb; padding: 30px; border: 1px solid #e5e7eb; }
          .button { display: inline-block; padding: 12px 30px; background: #dc2626; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
          .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 14px; }
          .warning { background: #fef2f2; border-left: 4px solid #dc2626; padding: 15px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Password Reset Request 🔒</h1>
          </div>
          <div class="content">
            <h2>Hi ${username},</h2>
            <p>We received a request to reset your password for your AspirantWire account.</p>
            <p>Click the button below to reset your password:</p>
            <div style="text-align: center;">
              <a href="${resetUrl}" class="button">Reset Password</a>
            </div>
            <p>Or copy and paste this link into your browser:</p>
            <p style="word-break: break-all; color: #dc2626;">${resetUrl}</p>
            <div class="warning">
              <strong>⚠️ Important:</strong>
              <ul>
                <li>This link will expire in 1 hour</li>
                <li>If you didn't request this, please ignore this email</li>
                <li>Your password will remain unchanged</li>
              </ul>
            </div>
          </div>
          <div class="footer">
            <p>© 2025 AspirantWire. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ Password reset email sent to ${email}`);
    return { success: true };
  } catch (error) {
    console.error('❌ Error sending password reset email:', error.message);
    throw error;
  }
};

/**
 * Send welcome email (after verification)
 */
const sendWelcomeEmail = async (email, username) => {
  if (!hasCredentials || !transporter) {
    console.log(`📧 [DEV EMAIL] Welcome email triggered for ${username} (${email})`);
    return { success: true, devMode: true };
  }

  const mailOptions = {
    from: `"AspirantWire" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: '🎉 Welcome to AspirantWire!',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #10b981; color: white; padding: 20px; text-align: center; border-radius: 5px 5px 0 0; }
          .content { background: #f9fafb; padding: 30px; border: 1px solid #e5e7eb; }
          .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Welcome to AspirantWire! 🎉</h1>
          </div>
          <div class="content">
            <h2>Congratulations, ${username}!</h2>
            <p>Your email has been verified successfully. You now have full access to AspirantWire.</p>
            <h3>What you can do:</h3>
            <ul>
              <li>📰 Read latest educational news and updates</li>
              <li>🔖 Bookmark your favorite articles</li>
              <li>🔍 Search for specific topics</li>
              <li>🌐 Switch between English and Kannada</li>
            </ul>
            <p style="text-align: center; margin-top: 30px;">
              <a href="${process.env.CLIENT_URL || 'http://localhost:3000'}" style="display: inline-block; padding: 12px 30px; background: #10b981; color: white; text-decoration: none; border-radius: 5px;">Start Exploring</a>
            </p>
          </div>
          <div class="footer">
            <p>© 2025 AspirantWire. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ Welcome email sent to ${email}`);
  } catch (error) {
    console.error('❌ Error sending welcome email:', error.message);
  }
};

module.exports = {
  sendVerificationEmail,
  sendPasswordResetEmail,
  sendWelcomeEmail
};
