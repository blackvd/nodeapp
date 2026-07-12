// Task 3: Using the THIRD-PARTY module 'nodemailer' to send an email.
// Install first with:  npm install nodemailer

const nodemailer = require('nodemailer');

// 1. Create a transporter — the object that knows HOW to send mail.
//    Here we use Gmail's SMTP service.
//
//    IMPORTANT: 'pass' is NOT your normal Gmail password. It must be a
//    16-character "App Password". To get one:
//      - Enable 2-Step Verification on your Google account
//      - Go to Google Account > Security > App passwords
//      - Generate a password for "Mail" and paste it below.
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'youremail@gmail.com',        // <-- your Gmail address
    pass: 'your16charAppPassword',       // <-- your Gmail App Password
  },
});

// 2. Define the mail options: who it's from, who it goes to, and the content.
const mailOptions = {
  from: 'youremail@gmail.com',
  to: 'recipient@example.com',           // <-- can be the same address to test
  subject: 'Test email from Node.js',
  text: 'Hello! This email was sent using nodemailer from a Node.js script.',
  // html: '<h1>Or send HTML instead of plain text</h1>',  // optional
};

// 3. Send the email. The callback receives an error (if any) and info on success.
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.error('Failed to send email:', error);
  } else {
    console.log('Email sent successfully!');
    console.log('Server response:', info.response);
  }
});
