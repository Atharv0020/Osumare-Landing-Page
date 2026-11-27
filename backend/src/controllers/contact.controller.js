
const Contact = require("../models/Contact");
const nodemailer = require("nodemailer");

// Send email notification through Gmail
async function sendNotification(contact) {
  const {
    GMAIL_USER,
    GMAIL_APP_PASSWORD,
    CONTACT_RECEIVER_EMAIL
  } = process.env;

  if (!GMAIL_USER || !GMAIL_APP_PASSWORD || !CONTACT_RECEIVER_EMAIL) {
    return "not_configured";
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: GMAIL_USER,
      pass: GMAIL_APP_PASSWORD
    }
  });

  await transporter.sendMail({
    from: `"Osumare Website" <${GMAIL_USER}>`,
    to: CONTACT_RECEIVER_EMAIL,
    replyTo: contact.email,
    subject: `New Website Enquiry from ${contact.name}`,
    text: `
Name: ${contact.name}
Email: ${contact.email}
Phone: ${contact.phone || "Not provided"}

Message:
${contact.message}
    `
  });

  return "sent";
}

// Create Contact
exports.createContact = async (req, res, next) => {
  try {
    const {
      name,
      email,
      phone = "",
      message
    } = req.body;

    // Required field validation
    if (!name || !email || !message) {
      return res.status(400).json({
        message: "Name, email and message are required."
      });
    }

    // Correct email validation
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!validEmail) {
      return res.status(400).json({
        message: "Please enter a valid email address."
      });
    }

    // Save contact to MongoDB first
    const contact = new Contact({
      name,
      email,
      phone,
      message
    });

    await contact.save();

    // Send Gmail notification
    try {
      contact.emailStatus = await sendNotification(contact);
      await contact.save();
    } catch (mailError) {
      console.error("Email notification failed:", mailError.message);

      contact.emailStatus = "failed";
      await contact.save();
    }

    return res.status(201).json({
      success: true,
      message:
        contact.emailStatus === "sent"
          ? "Thank you! Your message was saved and email notification was sent."
          : "Thank you! Your message was saved, but email notification is not configured or could not be sent.",
      id: contact._id
    });

  } catch (error) {
    next(error);
  }
};
