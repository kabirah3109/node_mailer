import express from "express";
import "dotenv/config";
import nodemailer from "nodemailer";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});


app.post("/send-email", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    const info = await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: email,
      replyTo: email,
      subject: `Thank you for contacting us, ${name}!`,
      text: `
    Hello ${name},

    Thank you for your message. We've received your inquiry and will get back to you soon.

    Your message:
    ${message}
  
    Best regards,
    Your Team
  `,
      html: `
    <h2>Hello ${name},</h2>
    <p>Thank you for your message. We've received your inquiry and will get back to you soon.</p>
    <h3>Your message:</h3>
    <p>${message}</p>
    <p>Best regards,<br>Your Team</p>
  `,
    });

    console.log("Message sent: %s", info.messageId);
    res.json({ message: "Email sent successfully!" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ error: "Failed to send email" });
  }
});

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Contact Form</title>
      <style>
        body { font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; padding: 20px; }
        .form-group { margin-bottom: 15px; }
        label { display: block; margin-bottom: 5px; }
        input, textarea { width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px; }
        button { background: #007bff; color: white; padding: 12px 20px; border: none; border-radius: 4px; cursor: pointer; }
        .success { color: green; }
        .error { color: red; }
      </style>
    </head>
    <body>
      <h1>Contact Me</h1>
      <form id="contactForm">
        <div class="form-group">
          <label for="name">Name</label>
          <input type="text" id="name" name="name" required>
        </div>
        <div class="form-group">
          <label for="email">Email</label>
          <input type="email" id="email" name="email" required>
        </div>
        <div class="form-group">
          <label for="message">Message</label>
          <textarea id="message" name="message" rows="5" required></textarea>
        </div>
        <button type="submit">Send Message</button>
      </form>
      <div id="result"></div>

      <script>
        document.getElementById('contactForm').addEventListener('submit', async (e) => {
          e.preventDefault();
          const form = e.target;
          const formData = new FormData(form);
          const data = Object.fromEntries(formData);

          const resultDiv = document.getElementById('result');
          resultDiv.innerHTML = '<p>Sending...</p>';

          try {
            const response = await fetch('/send-email', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify(data),
            });

            const result = await response.json();

            if (response.ok) {
              resultDiv.innerHTML = '<p class="success">✅ Message sent successfully!</p>';
              form.reset();
            } else {
              resultDiv.innerHTML = '<p class="error">❌ ' + result.error + '</p>';
            }
          } catch (error) {
            resultDiv.innerHTML = '<p class="error">❌ Network error. Please try again.</p>';
          }
        });
      </script>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`📧 Email server running on http://localhost:${PORT}`);
});

//
// const info = await transporter.sendMail({
//   from: process.env.GMAIL_USER,

//   to: email,
//   replyTo: email,
//   subject: `New Contact Form Message from ${name}`,
//   text: `
//     Name: ${name}
//     Email: ${email}
//     Message: ${message}
//   `,
//   html: `
//     <h2>New Contact Form Submission</h2>
//     <p><strong>Name:</strong> ${name}</p>
//     <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
//     <p><strong>Message:</strong></p>
//     <p>${message}</p>
//   `,
// });
//     subject: `Thank you for contacting us, ${name}!`,
//     text: `
//     Hello ${name},
