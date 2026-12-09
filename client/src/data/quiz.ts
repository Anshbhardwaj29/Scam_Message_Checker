export type QuizItem = { text: string; from: string; answer: 'Scam' | 'Safe'; explain: string }

// All fictional: masked numbers and fake domains.
export const QUIZ: QuizItem[] = [
  {
    from: 'VM-SBIINB',
    text: 'Your OTP for login is 482913. Do not share this OTP with anyone. SBI never asks for OTP.',
    answer: 'Safe',
    explain: 'A real OTP SMS warns you not to share it, has no link and does not ask you to do anything.',
  },
  {
    from: '+91 98XXXXXX11',
    text: 'Dear customer your SBI account is blocked today. Update KYC: http://sbi-kyc-verify.xyz',
    answer: 'Scam',
    explain: 'A bank never sends KYC links from a personal number. "sbi-kyc-verify.xyz" is not the official SBI site (sbi.bank.in).',
  },
  {
    from: 'WhatsApp: "Mumbai Police"',
    text: 'Drugs were found in a parcel linked to your Aadhaar. Join a video call now or an arrest warrant will be issued.',
    answer: 'Scam',
    explain: 'Classic digital arrest. Police never investigate or arrest over WhatsApp video calls.',
  },
  {
    from: 'JM-JIOINF',
    text: 'Recharge of Rs 299 successful. Validity 28 days. Check balance in MyJio app.',
    answer: 'Safe',
    explain: 'A plain confirmation with no link, no urgency and nothing asked from you.',
  },
  {
    from: '+91 70XXXXXX45',
    text: 'Sir, ₹5,000 went to your account by mistake. I have sent a request, please enter your UPI PIN to return it.',
    answer: 'Scam',
    explain: 'Entering a UPI PIN only ever sends money. "Return by request" is the refund trick.',
  },
  {
    from: 'AD-AMAZON',
    text: 'Your order has been delivered. Rate your delivery experience in the Amazon app.',
    answer: 'Safe',
    explain: 'It points you to the official app and does not ask for money or details.',
  },
  {
    from: 'Telegram',
    text: 'Part-time job! Like YouTube videos and earn ₹3,000 a day. Deposit ₹500 first to unlock VIP tasks.',
    answer: 'Scam',
    explain: 'A job that asks you to pay a deposit is a task scam.',
  },
  {
    from: 'WhatsApp: Unknown',
    text: 'Check your PM Kisan payment status. Install this app 👉 PMKisan_Update.apk',
    answer: 'Scam',
    explain: 'APK files shared on chats are malware. Government schemes use official sites only.',
  },
  {
    from: 'BX-HDFCBK',
    text: 'Rs 1,500 debited from a/c XX4321 via UPI. Not you? Call the number on the back of your card or report in the HDFC Bank app.',
    answer: 'Safe',
    explain: 'It sends you to the card or official app, not to an unknown number or link.',
  },
  {
    from: '+91 89XXXXXX20',
    text: 'Dear consumer, your electricity will be disconnected tonight at 9:30 PM. Contact our officer immediately: 89XXXXXX20',
    answer: 'Scam',
    explain: 'Electricity boards do not send personal mobile numbers with "tonight" deadlines.',
  },
]
