import { sendEnquiryEmail } from '../config/mailer.js';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+]?[(]?[0-9]{1,4}[)]?[0-9\s.-]{6,20}$/;
const stripControlCharacters = (value) => value.replace(/[\u0000-\u001F\u007F]/g, ' ');
const sanitize = (value, maxLength) => stripControlCharacters(value.trim()).replace(/\s+/g, ' ').slice(0, maxLength);

export async function createEnquiry(request, response, next) {
  try {
    const payload = request.body ?? {};
    const name = sanitize(String(payload.name ?? ''), 100);
    const company = sanitize(String(payload.company ?? ''), 150);
    const email = sanitize(String(payload.email ?? ''), 254).toLowerCase();
    const product = sanitize(String(payload.product ?? ''), 150);
    const notes = sanitize(String(payload.notes ?? payload.enquiry ?? ''), 4000);
    const phone = sanitize(String(payload.phone ?? ''), 32);

    if (!name || !company || !email || !product) {
      return response.status(400).json({ error: 'Name, company, email, and product are required.' });
    }
    if (!emailPattern.test(email)) {
      return response.status(400).json({ error: 'Provide a valid email address.' });
    }
    if (phone && !phonePattern.test(phone)) {
      return response.status(400).json({ error: 'Provide a valid phone number.' });
    }

    await sendEnquiryEmail({ name, company, email, phone, product, notes });
    return response.status(202).json({ message: 'Your enquiry has been sent successfully.' });
  } catch (error) {
    return next(error);
  }
}
