import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: "https://vaulto-code-internship.vercel.app",
  "https://vaulto-code-internship-5v6jinwtg-abhisheks-projects-680a2fd9.vercel.app",// allow only your portfolio site
  methods: ["GET", "POST"], // allowed methods
  allowedHeaders: ["Content-Type"], // allowed headers
}));
app.use(express.json());
app.use(express.static("public")); // Serve frontend

// POST route to send email
app.post("/contact", async (req, res) => {
  const { name, email, description } = req.body; // match frontend

  if (!name || !email || !description) {
    return res.status(400).json({ success: false, error: "All fields are required" });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, // use App Password if 2FA
      },
    });

    const mailOptions = {
      from: email,
      to: process.env.RECEIVER_EMAIL,
      subject: `Portfolio Contact Form: ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nProject Description:\n${description}`,
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ success: false, error: "Failed to send message" });
  }
});

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));



