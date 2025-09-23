// import express from "express";
// import "dotenv/config";
// import nodemailer from "nodemailer";

// const app = express();
// const PORT = 3000;

// app.use(express.json());
// app.use(express.static("public"));

// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: process.env.GMAIL_USER,
//     pass: process.env.GMAIL_PASS,
//   },
// });


// app.post("/send-email", async (req, res) => {
//   const { name, email, message } = req.body;

//   if (!name || !email || !message) {
//     return res.status(400).json({ error: "All fields are required" });
//   }

//   try {
//     const info = await transporter.sendMail({
//       from: process.env.GMAIL_USER,
//       to: email,
//       replyTo: email,
//       subject: `Thank you for contacting us, ${name}!`,
//       text: `
//     Hello ${name},

//     Thank you for your message. We've received your inquiry and will get back to you soon.

//     Your message:
//     ${message}
  
//     Best regards,
//     Your Team
//   `,
//       html: `
//     <h2>Hello ${name},</h2>
//     <p>Thank you for your message. We've received your inquiry and will get back to you soon.</p>
//     <h3>Your message:</h3>
//     <p>${message}</p>
//     <p>Best regards,<br>Your Team</p>
//   `,
//     });

//     console.log("Message sent: %s", info.messageId);
//     res.json({ message: "Email sent successfully!" });
//   } catch (error) {
//     console.error("Error sending email:", error);
//     res.status(500).json({ error: "Failed to send email" });
//   }
// });

// app.get("/", (req, res) => {
//   res.send(`
//     <!DOCTYPE html>
//     <html>
//     <head>
//       <title>NodeMailer||Contact Form</title>
//        <style>
//     body {
//       font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
//       max-width: 600px;
//       margin: 20px auto;
//       padding: 15px;
//       background-color: #f8f9fa;
//       color: #212529;
//     }

//     h1 {
//       font-size: 1.8rem;
//       text-align: center;
//       margin-bottom: 20px;
//       color: #343a40;
//     }

//     .form-group {
//       margin-bottom: 20px;
//     }

//     label {
//       display: block;
//       margin-bottom: 8px;
//       font-weight: 600;
//       color: #495057;
//       font-size: 1rem;
//     }

//     input,
//     textarea {
//       width: 100%;
//       padding: 14px;
//       font-size: 1rem;
//       border: 2px solid #ced4da;
//       border-radius: 8px;
//       transition: border-color 0.3s ease;
//       box-sizing: border-box;
//     }

//     input:focus,
//     textarea:focus {
//       outline: none;
//       border-color: #007bff;
//       box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.25);
//     }

//     button {
//       width: 100%;
//       padding: 16px;
//       font-size: 1.1rem;
//       font-weight: 600;
//       background-color: #007bff;
//       color: white;
//       border: none;
//       border-radius: 8px;
//       cursor: pointer;
//       transition: background-color 0.3s ease;
//       margin-top: 10px;
//     }
//   button:hover {
//       background-color: #0056b3;
//     }

//     button:active {
//       transform: translateY(1px);
//     }

//     .success {
//       color: #28a745;
//       font-weight: 600;
//       text-align: center;
//       margin-top: 20px;
//       font-size: 1.1rem;
//     }

//     .error {
//       color: #dc3545;
//       font-weight: 600;
//       text-align: center;
//       margin-top: 20px;
//       font-size: 1.1rem;
//     }

//     @media (max-width: 768px) {
//       body {
//         margin: 10px;
//         padding: 10px;
//       }
//           h1 {
//         font-size: 1.5rem;
//       }
      
//       input,
//       textarea,
//       button {
//         padding: 16px;
//         font-size: 1.1rem;
//       }
//     }
//   </style>
//     </head>
//     <body>
//       <h1>Contact Me</h1>
//       <form id="contactForm">
//         <div class="form-group">
//           <label for="name">Name</label>
//           <input type="text" id="name" name="name" required>
//         </div>
//         <div class="form-group">
//           <label for="email">Email</label>
//           <input type="email" id="email" name="email" required>
//         </div>
//         <div class="form-group">
//           <label for="message">Message</label>
//           <textarea id="message" name="message" rows="5" required></textarea>
//         </div>
//         <button type="submit">Send Message</button>
//       </form>
//       <div id="result"></div>

//       <script>
//         document.getElementById('contactForm').addEventListener('submit', async (e) => {
//           e.preventDefault();
//           const form = e.target;
//           const formData = new FormData(form);
//           const data = Object.fromEntries(formData);

//           const resultDiv = document.getElementById('result');
//           resultDiv.innerHTML = '<p>Sending...</p>';

//           try {
//             const response = await fetch('/send-email', {
//               method: 'POST',
//               headers: {
//                 'Content-Type': 'application/json',
//               },
//               body: JSON.stringify(data),
//             });

//             const result = await response.json();

//             if (response.ok) {
//               resultDiv.innerHTML = '<p class="success">✅ Message sent successfully!</p>';
//               form.reset();
//             } else {
//               resultDiv.innerHTML = '<p class="error">❌ ' + result.error + '</p>';
//             }
//           } catch (error) {
//             resultDiv.innerHTML = '<p class="error">❌ Network error. Please try again.</p>';
//           }
//         });
//       </script>
//     </body>
//     </html>
//   `);
// });




// app.listen(PORT, () => {
//   console.log(`📧 Email server running on http://localhost:${PORT}`);
// });


import express from 'express';
import 'dotenv/config';
import nodemailer from 'nodemailer';

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', './views');

app.use(express.static('public'));
app.use(express.json());


const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

app.get('/', (req, res) => {
  res.render('contact', { message: null });
});


app.post('/send-email', async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required' });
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

    console.log('Message sent: %s', info.messageId);
    res.json({ message: 'Email sent successfully!' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ error: 'Failed to send email' });
  }
});

app.listen(PORT, () => {
  console.log(`📧 Email server running on http://localhost:${PORT}`);
});