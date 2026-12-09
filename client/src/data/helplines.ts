// Contact directory. Numbers are well-known public helplines published on official websites.
// Every entry links to the official site so users can verify before calling.
// IMPORTANT: re-verify numbers before any release; organisations change them.

export type Contact = {
  name: string
  note?: string
  phones?: string[]
  whatsapp?: string
  email?: string
  website?: string
  tags?: string[]
}

// Last cross-checked against official websites: December 2026.
export const LAST_VERIFIED = 'December 2026'

export type ContactGroup = { id: string; title: string; subtitle: string; contacts: Contact[] }

export const EMERGENCY: Contact[] = [
  {
    name: 'National Cyber Crime Helpline',
    note: 'Lost money? Call within the first hour (golden hour). They ask banks to freeze the money.',
    phones: ['1930'],
    website: 'https://cybercrime.gov.in',
    tags: ['fraud', 'upi', 'digital arrest'],
  },
  {
    name: 'Emergency (Police / Ambulance / Fire)',
    note: 'Immediate danger, threats, or someone at your door.',
    phones: ['112'],
    website: 'https://112.gov.in',
  },
]

export const GROUPS: ContactGroup[] = [
  {
    id: 'govt',
    title: 'Government complaint portals',
    subtitle: 'Official places to report fraud. Free, no agent needed.',
    contacts: [
      {
        name: 'National Cyber Crime Reporting Portal',
        note: 'Online complaint for any cyber fraud. Note your acknowledgement number.',
        phones: ['1930'],
        website: 'https://cybercrime.gov.in',
        tags: ['complaint', 'fir'],
      },
      {
        name: 'Sanchar Saathi – Chakshu',
        note: 'Report fraud calls, SMS & WhatsApp numbers. Also check how many SIMs are in your name.',
        website: 'https://sancharsaathi.gov.in',
        tags: ['report number', 'sim', 'whatsapp'],
      },
      {
        name: 'RBI Complaint Management System',
        note: 'If your bank does not resolve a fraud complaint within 30 days.',
        phones: ['14448'],
        email: 'crpc@rbi.org.in',
        website: 'https://cms.rbi.org.in',
        tags: ['bank', 'ombudsman'],
      },
      {
        name: 'RBI Sachet',
        note: 'Report illegal deposit / chit fund / investment schemes.',
        website: 'https://sachet.rbi.org.in',
        tags: ['investment'],
      },
      {
        name: 'National Consumer Helpline',
        note: 'Online shopping, refund and service complaints.',
        phones: ['1915'],
        whatsapp: '918800001915',
        website: 'https://consumerhelpline.gov.in',
        tags: ['shopping', 'refund'],
      },
      {
        name: 'UIDAI (Aadhaar)',
        note: 'Aadhaar misuse? Lock your biometrics in the mAadhaar app.',
        phones: ['1947'],
        website: 'https://uidai.gov.in',
        tags: ['aadhaar'],
      },
      {
        name: 'SEBI SCORES',
        note: 'Stock tips / investment advisor fraud.',
        phones: ['1800 266 7575', '1800 22 7575'],
        website: 'https://scores.sebi.gov.in',
        tags: ['investment', 'stock'],
      },
      {
        name: 'CERT-In (phishing sites & emails)',
        note: 'Report phishing websites and emails.',
        email: 'incident@cert-in.org.in',
        website: 'https://www.cert-in.org.in',
        tags: ['phishing', 'email'],
      },
      {
        name: 'TRAI DND (spam calls)',
        note: 'Call or SMS 1909 to stop promotional calls.',
        phones: ['1909'],
        website: 'https://www.trai.gov.in',
        tags: ['spam'],
      },
      {
        name: 'Women Helpline',
        note: 'Sextortion / harassment. You can also report on cybercrime.gov.in anonymously.',
        phones: ['181'],
        tags: ['sextortion'],
      },
    ],
  },
  {
    id: 'banks',
    title: 'Bank customer care',
    subtitle: 'To block a card or account. The number is also printed on the back of your card.',
    contacts: [
      { name: 'State Bank of India (SBI)', phones: ['1800 1234', '1800 2100', '1800 11 1109'], note: '1800 11 1109: report unauthorised transactions.', email: 'report.phishing@sbi.co.in', website: 'https://sbi.bank.in/web/customer-care/contact-centre' },
      { name: 'HDFC Bank', phones: ['1800 1600', '1800 2600'], website: 'https://www.hdfc.bank.in/contact-us/customer-care' },
      { name: 'ICICI Bank', phones: ['1800 1080'], website: 'https://www.icici.bank.in/customer-care' },
      { name: 'Axis Bank', phones: ['1800 108 5577', '1860 419 5555'], note: '1860 419 5555: lost or stolen cards.', website: 'https://axis.bank.in/contact-us' },
      { name: 'Kotak Mahindra Bank', phones: ['1860 266 0811'], note: 'Phone banking, 8 AM to 8 PM, Mon–Sat.', website: 'https://www.kotak.com/en/customer-service/contact-us.html' },
      { name: 'Punjab National Bank (PNB)', phones: ['1800 1800', '1800 2021'], website: 'https://pnb.bank.in/contact-us.html' },
      { name: 'Bank of Baroda', phones: ['1800 5700', '1800 5000'], note: 'Also for blocking cards and freezing debits after fraud.', website: 'https://www.bankofbaroda.bank.in/contact-us' },
      { name: 'Canara Bank', phones: ['1800 1030'], website: 'https://canarabank.bank.in/pages/contactus' },
      { name: 'Union Bank of India', phones: ['1800 2333', '1800 8333'], website: 'https://www.unionbankofindia.bank.in/en/common/contact-us' },
      { name: 'Bank of India', note: 'Check the toll-free number on the official contact page or the back of your card.', website: 'https://bankofindia.bank.in' },
      { name: 'IndusInd Bank', phones: ['1860 267 7777'], website: 'https://www.indusind.bank.in/footer/customer-care/contact-us.html' },
      { name: 'Yes Bank', phones: ['1800 1200'], email: 'yestouch@yes.bank.in', website: 'https://yesorigins.yes.bank.in/ords/r/yesorigins/complaint-form/main' },
      { name: 'IDFC FIRST Bank', phones: ['1800 10 888'], website: 'https://www.idfcfirst.bank.in' },
    ],
  },
  {
    id: 'apps',
    title: 'UPI / payment apps',
    subtitle: "Raising a complaint from the app's own Help section is the safest option.",
    contacts: [
      { name: 'PhonePe', phones: ['080 6872 7374', '022 6872 7374'], website: 'https://www.phonepe.com/contact-us/', note: 'Or: PhonePe app → Help' },
      { name: 'Paytm', website: 'https://paytm.com', note: 'Use Paytm app → Profile → Help & Support. Raise disputes from the transaction itself.' },
      { name: 'Google Pay', website: 'https://support.google.com/pay/india/answer/10084701', note: 'Use GPay app → Profile → Help & feedback, or the grievance page.' },
      { name: 'NPCI DigiSaathi (all digital payments)', phones: ['14431', '1800 891 3333'], website: 'https://www.npci.org.in/digisaathi', note: 'Official 24x7 help for UPI and other digital payments.' },
    ],
  },
]

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`
