// lib/utils.ts

export interface RecordItem {
  id: string;
  refId: string;
  name: string;
  phone: string;
  locality: string;
  type: string;
  notes: string;
  status: string;
  appliedDate: string;
  worker: string;
  workerPhone: string;
  rejectReason: string;
  remarks: string;
  lastUpdated: string;
  dmSent: boolean;
  dmSentBy?: string;
  dmSentAt?: string;
  isDuplicate: boolean;
  doNotContact: boolean;
  rowIndex: number;
}

export const norm = (s: unknown) => String(s ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');
export const isYes = (v: unknown) => ['yes', 'y', 'true', 'sent', 'dmsent', 'done'].includes(norm(v));

export const cleanPhoneNumber = (phoneStr: string) => {
  if (!phoneStr) return { cleanPhone: '', isValid: false };
  let digits = phoneStr.replace(/\D/g, '');
  if (digits.startsWith('91') && digits.length === 12) digits = digits.slice(2);
  else if (digits.startsWith('0') && digits.length === 11) digits = digits.slice(1);
  return { cleanPhone: digits, isValid: digits.length === 10 };
};

export const toTitleCase = (str: string) => 
  str ? str.toLowerCase().replace(/(?:^|\s|-|\()\S/g, (m) => m.toUpperCase()) : '';

export const formatRef = (ref: string) => 
  ref.length > 16 ? `${ref.slice(0, 5)}...${ref.slice(-4)}` : ref;

export const normalizeStatus = (st: string) => {
  const s = String(st || '').toLowerCase();
  if (s.includes('approve') || s.includes('done')) return 'Approved';
  if (s.includes('reject')) return 'Rejected';
  return 'Pending';
};

export const normalizeForm = (type: string) => {
  const t = String(type || '').toLowerCase();
  if (t.includes('6') || t.includes('new')) return 'Form 6';
  if (t.includes('8') || t.includes('correct')) return 'Form 8';
  return 'Unknown';
};

export const parseDate = (dStr: string) => {
  if (!dStr || dStr === '—') return null;
  const clean = dStr.split(' ')[0]; // Strip time if any
  const parts = clean.split(/[-/]/);
  if (parts.length === 3) {
    if (parts[2].length === 4) return new Date(Number(parts[2]), Number(parts[1]) - 1, Number(parts[0])); // dd/mm/yyyy
    if (parts[0].length === 4) return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])); // yyyy-mm-dd
  }
  const d = new Date(clean);
  return isNaN(d.getTime()) ? null : d;
};

export const isApproved = (st: string) => normalizeStatus(st) === 'Approved';
export const isRejected = (st: string) => normalizeStatus(st) === 'Rejected';

export const getWhatsAppMessageText = (item: RecordItem, template: string = 'auto'): string => {
  const name = item.name !== '—' ? item.name : 'Applicant';
  const ref = item.refId !== '—' ? item.refId : 'Pending';
  const status = normalizeStatus(item.status);

  if (template === 'approved' || (template === 'auto' && status === 'Approved')) {
    return `Assalamu Alaikum ${name},\nThis is from AIMIM Bandlaguda Jagir.\nGood news! Your Voter ID application (Ref: ${ref}) has been approved.\nJazakAllah Khair.`;
  }
  if (template === 'rejected' || (template === 'auto' && status === 'Rejected')) {
    const rawReason = item.rejectReason && item.rejectReason !== '—' ? item.rejectReason.trim() : '';
    const reason = rawReason || 'some documents need to be updated';
    return `Assalamu Alaikum ${name},\nThis is from AIMIM Bandlaguda Jagir.\nYour Voter ID application (Ref: ${ref}) needs correction: ${reason}. Please contact us so we can help you fix it.\nJazakAllah Khair.`;
  }
  return `Assalamu Alaikum ${name},\nThis is from AIMIM Bandlaguda Jagir.\nYour Voter ID application (Ref: ${ref}) is currently under review. We will update you as soon as it is processed.\nJazakAllah Khair.`;
};

// Apple-style smooth Framer Motion presets
export const springTransition = { type: 'spring' as const, damping: 22, stiffness: 350, mass: 0.7 };
export const sheetSpring = { type: 'spring' as const, damping: 26, stiffness: 320, mass: 0.9 };
export const softSpring = { type: 'spring' as const, damping: 28, stiffness: 300, mass: 0.8 };
export const stagger = (i: number) => ({ '--i': Math.min(i, 8) } as React.CSSProperties); // Capped stagger for performance

// Shared Info Content (Terms, Privacy, Support)
export const INFO_CONTENT = {
  support: {
    title: "Support",
    intro: "Need help with access or the portal? Contact the maintainer.",
    contact: {
      name: "Tafeem (Maintainer)",
      phone: "7673930465",
      email: "esrarabdultafeem@gmail.com"
    },
    waLink: "https://wa.me/917673930465?text=Assalamu%20Alaikum%20Tafeem%2C%20I%20need%20help%20with%20the%20AIMIM%20Bandlaguda%20Jagir%20Team%20Portal.",
    note: "Forgot your passkey? Ask your ward lead or contact Tafeem. Passkeys are never shared over email."
  },
  terms: {
    title: "Terms of Use",
    intro: "AIMIM Team Portal, DEV 121 Bandlaguda Jagir. Under Shaik Rafeeq Sahab. Led by Mohtashim Sahab. Maintained by Tafeem.",
    sections: [
      { h: "1. Authorised use only", p: "This portal is for authorised AIMIM Bandlaguda Jagir team members managing Voter ID application follow-ups. Do not use it for any other purpose." },
      { h: "2. Keep your passkey private", p: "Your executive passkey is personal to your team. Do not share it, post it, or let anyone outside the team use it. Log out on shared devices." },
      { h: "3. Handle applicant data responsibly", p: "Applicant names, phone numbers, ward details and application status must only be used to help the applicant with their Voter ID process. Do not copy, export, forward or screenshot this data for any other reason." },
      { h: "4. Messaging rules", p: "WhatsApp messages sent through the portal must be respectful and limited to application updates. Never message anyone marked 'Do Not Contact'. Mark a DM as sent only after you actually sent it." },
      { h: "5. Accuracy", p: "Select your own name when you choose your identity so that DM activity is recorded correctly. Do not mark records on behalf of someone else." },
      { h: "6. Activity is recorded", p: "Actions such as who marked a DM as sent and when are saved in the shared sheet for team coordination and accountability." },
      { h: "7. Access and changes", p: "Access can be removed or the passkey changed at any time by the leadership or maintainer. These terms may be updated, and continued use means you accept the latest version." },
      { h: "8. No guarantees", p: "The portal syncs from a Google Sheet and may be delayed or briefly unavailable. Always confirm important details directly with the applicant or the official Voter ID portal." }
    ],
    lastUpdated: "October 2026"
  },
  privacy: {
    title: "Privacy Policy",
    intro: "How the AIMIM Bandlaguda Jagir Team Portal handles information.",
    sections: [
      { h: "1. What we handle", p: "Voter ID application details entered by the team: applicant name, phone number, ward, form type (Form 6 / Form 8), status, application reference, assigned member, remarks and DM status." },
      { h: "2. Where it is stored", p: "Data is stored in the team's Google Sheet and read by the portal over a secured link. The portal does not run its own separate database." },
      { h: "3. On your device", p: "Your passkey is kept only in your browser session and is cleared when you log out or close the tab. Your selected team member name is remembered on your device so you do not have to choose it every time. No advertising or tracking cookies are used, and the site is hidden from search engines." },
      { h: "4. How it is used", p: "Only to track applications, show progress, and contact applicants about their Voter ID status through WhatsApp or phone. Phone numbers are partly masked in the records table." },
      { h: "5. Sharing", p: "We do not sell or share applicant data with any third party. Messages sent through WhatsApp are handled by WhatsApp under its own policy." },
      { h: "6. Access control", p: "Only team members with the executive passkey can view data. Applicants marked 'Do Not Contact' are never messaged from the portal." },
      { h: "7. Your rights", p: "An applicant can ask the team at any time to correct or remove their details, or to stop contacting them. Contact support for this." },
      { h: "8. Questions", p: "Reach the maintainer through the Support link: Tafeem, 7673930465, esrarabdultafeem@gmail.com." }
    ],
    lastUpdated: "October 2026"
  }
};