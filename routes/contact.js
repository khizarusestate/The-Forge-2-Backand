import express from "express";
import nodemailer from "nodemailer";

const router = express.Router();

const EMAIL_USER = process.env.EMAIL_USER || "khizarusestate@gmail.com";
const EMAIL_PASS = process.env.EMAIL_PASS || "";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "khizarusestate@gmail.com";

router.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body || {};

    if (!name || !email || !message) {
      return res
        .status(400)
        .json({ ok: false, message: "name, email and message are required" });
    }

    if (!EMAIL_PASS) {
      return res.status(500).json({
        ok: false,
        message: "Email service is not configured. Set EMAIL_PASS.",
      });
    }

    const transport = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS,
      },
    });

    await transport.sendMail({
      from: EMAIL_USER,
      to: email,
      subject: "Your Request was Sent to The Forge!",
      text: `Hi, ${name}! Your request was received. Please wait for our response. Thanks!`,
    });

    await transport.sendMail({
      from: EMAIL_USER,
      to: ADMIN_EMAIL,
      subject: "A Contact Request from The Forge",
      text: `Customer: ${name}\nEmail: ${email}\nMessage: ${message}`,
    });

    return res.status(200).json({
      ok: true,
      message: "Contact request sent successfully.",
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: "Failed to send contact request.",
    });
  }
});

export default router;
