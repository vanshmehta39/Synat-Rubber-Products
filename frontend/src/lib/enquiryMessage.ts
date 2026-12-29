import { CONTACT_INFO } from '../data/catalog';
import type { EnquiryItem } from './enquiryList';
import { getProduct } from './products';

export type Channel = 'whatsapp' | 'email';

export interface EnquiryFields {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
  partDescription: string;
  partSize: string;
  partMaterial: string;
  partQuantity: string;
}

const HEADING = 'New enquiry for Synat Rubber Products';

/**
 * The enquiry as a letter from the customer to Synat. Empty parts are left out.
 * *Stars* show as bold in WhatsApp and are removed for email.
 */
export function draftMessage(f: EnquiryFields, items: EnquiryItem[], hasPhotos: boolean, channel: Channel): string {
  const labelled = (rows: [string, string][]) => rows.filter(([, value]) => value.trim()).map(([label, value]) => `${label}: ${value.trim()}`);

  const products = items.flatMap((item, i) => {
    const product = getProduct(item.id);
    if (!product) return [];
    const line = `${i + 1}. ${product.title}, part code ${product.partCode}`;
    return item.quantity.trim() ? [line, `    Quantity: ${item.quantity.trim()}`] : [line];
  });
  const custom = [f.partDescription.trim(), ...labelled([['Size', f.partSize], ['Material', f.partMaterial], ['Quantity', f.partQuantity]])].filter(Boolean);
  const wantsQuote = products.length > 0 || custom.length > 0;

  const blocks = [
    [`*${HEADING}*`],
    ['Hello Synat Rubber Products,'],
    [`I am ${f.name.trim()} from ${f.company.trim()}. ${wantsQuote ? 'I would like a quotation for the following.' : 'I have an enquiry for you.'}`],
    products.length ? ['*Products I need*', ...products] : [],
    custom.length ? ['*Part I need custom made*', ...custom] : [],
    f.message.trim() ? [wantsQuote ? '*More details*' : '*My enquiry*', f.message.trim()] : [],
    // Links can carry only text, so the customer attaches the photos themselves.
    hasPhotos ? [channel === 'email' ? 'My photos or drawings are attached to this email.' : 'I am also sending my photos or drawings in this chat.'] : [],
    ['*My contact details*', ...labelled([['Name', f.name], ['Company', f.company], ['Email', f.email], ['Phone', f.phone]])],
    ['Thank you.'],
  ];
  return blocks.filter((block) => block.length).map((block) => block.join('\n')).join('\n\n');
}

export const plain = (message: string) => message.replace(/^\*(.+?)\*$/gm, '$1');

export const whatsappLink = (message: string) => `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(message)}`;

const mailParts = (message: string, company: string) => ({
  subject: encodeURIComponent(`${HEADING} from ${company.trim()}`),
  // The subject already carries the heading, so the email starts at the greeting.
  body: encodeURIComponent(plain(message).split('\n\n').slice(1).join('\n\n').replace(/\n/g, '\r\n')),
});

export function mailLink(message: string, company: string) {
  const { subject, body } = mailParts(message, company);
  return `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
}

export function gmailLink(message: string, company: string) {
  const { subject, body } = mailParts(message, company);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_INFO.email}&su=${subject}&body=${body}`;
}
