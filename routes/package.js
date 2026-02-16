import express from "express";
import nodemailer from "nodemailer";

const router = express.Router();

const EMAIL_USER = process.env.EMAIL_USER || "khizarusestate@gmail.com";
const EMAIL_PASS = process.env.EMAIL_PASS || "";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "khizarusestate@gmail.com";
const VALID_PLANS = new Set(["Standard", "Ultimate", "Premium", "Demo"]);

router.post("/package", async (req, res) => {
  try {
    const { name, email, plan } = req.body || {};

    if (!name || !email || !plan) {
      return res
        .status(400)
        .json({ ok: false, message: "name, email and plan are required" });
    }

    if (!VALID_PLANS.has(plan)) {
      return res.status(400).json({ ok: false, message: "Invalid plan selected" });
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
      text: `Hi, ${name}! Your selected package is ${plan}. You can join from tomorrow. Thanks!`,
    });

    await transport.sendMail({
      from: EMAIL_USER,
      to: ADMIN_EMAIL,
      subject: "A Package Request from The Forge",
      text: `Customer: ${name}\nEmail: ${email}\nPackage: ${plan}`,
    });

    return res.status(200).json({
      ok: true,
      message: "Package request sent successfully.",
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: "Failed to send package request.",
    });
  }
});

export default router;
