import Contact from '../models/Contact.js';
import sendEmail from '../utils/sendEmail.js';

// @desc    Submit new contact inquiry
// @route   POST /api/contact
// @access  Public
export const submitContact = async (req, res) => {
  try {
    const {
      fullName,
      businessName,
      email,
      phone,
      websiteOrInstagram,
      businessType,
      servicesRequired,
      monthlyBudget,
      message,
    } = req.body;

    if (!fullName || !businessName || !email || !phone || !businessType || !monthlyBudget || !message) {
      return res.status(400).json({ message: 'Please fill in all required fields' });
    }

    const contact = await Contact.create({
      fullName,
      businessName,
      email,
      phone,
      websiteOrInstagram,
      businessType,
      servicesRequired: servicesRequired || [],
      monthlyBudget,
      message,
    });

    // Send email notification to Admin
    const adminEmailContent = `
      <h2>New Consultation Request - GrowVanta</h2>
      <p><strong>Client Name:</strong> ${fullName}</p>
      <p><strong>Business Name:</strong> ${businessName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Website / IG:</strong> ${websiteOrInstagram || 'N/A'}</p>
      <p><strong>Business Type:</strong> ${businessType}</p>
      <p><strong>Services Required:</strong> ${Array.isArray(servicesRequired) ? servicesRequired.join(', ') : servicesRequired}</p>
      <p><strong>Monthly Budget:</strong> ${monthlyBudget}</p>
      <p><strong>Message:</strong> ${message}</p>
    `;

    await sendEmail({
      to: process.env.ADMIN_EMAIL || 'contact@growvanta.com',
      subject: `🚨 New Lead: ${businessName} (${fullName})`,
      html: adminEmailContent,
    });

    // Send confirmation email to Client
    const clientEmailContent = `
      <h3>Thank you for reaching out to GrowVanta!</h3>
      <p>Hi ${fullName},</p>
      <p>We received your request for a free consultation. Our social media strategy team will review your business details and get back to you within 24 hours.</p>
      <p>Best regards,<br/><strong>Team GrowVanta</strong><br/><em>We Manage Your Social. You Grow Your Business.</em></p>
    `;

    await sendEmail({
      to: email,
      subject: `We received your consultation request - GrowVanta`,
      html: clientEmailContent,
    });

    res.status(201).json({
      success: true,
      message: 'Thank you! Your consultation request has been received. Our team will contact you shortly.',
      data: contact,
    });
  } catch (error) {
    console.error('Contact Submission Error:', error);
    res.status(500).json({ message: 'Server error while processing your inquiry' });
  }
};

// @desc    Get all inquiries
// @route   GET /api/contact
// @access  Private/Admin
export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update contact status
// @route   PUT /api/contact/:id
// @access  Private/Admin
export const updateContactStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const contact = await Contact.findById(req.params.id);

    if (contact) {
      contact.status = status || contact.status;
      const updatedContact = await contact.save();
      res.json(updatedContact);
    } else {
      res.status(404).json({ message: 'Inquiry not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete contact inquiry
// @route   DELETE /api/contact/:id
// @access  Private/Admin
export const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (contact) {
      await contact.deleteOne();
      res.json({ message: 'Inquiry removed' });
    } else {
      res.status(404).json({ message: 'Inquiry not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
