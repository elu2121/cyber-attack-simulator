export const phishingEmails = [
  {
    id: 1,
    type: 'phishing',
    from: 'security-alert@paypa1-verify.com',
    subject: '⚠️ URGENT: Your PayPal account has been suspended!',
    body: `Dear Valued Customer,

We have detected suspicious activity on your PayPal account. Your account has been TEMPORARILY SUSPENDED.

You must verify your identity IMMEDIATELY or your account will be permanently closed within 24 hours.

Click here to verify now: http://paypa1-secure-login.xyz/verify

You will need to provide:
• Full name
• Credit card number
• Social Security Number
• Password

Failure to act within 24 hours will result in permanent account closure.

PayPal Security Team`,
    indicators: [
      'Sender domain is "paypa1-verify.com" — not the real paypal.com',
      'Extreme urgency: "IMMEDIATELY", "24 hours", "permanently closed"',
      'Requests sensitive info: credit card, SSN, password',
      'Suspicious link: paypa1-secure-login.xyz',
      'Generic greeting: "Dear Valued Customer"',
    ],
    difficulty: 'Easy',
  },
  {
    id: 2,
    type: 'legitimate',
    from: 'no-reply@github.com',
    subject: '[GitHub] Please verify your email address',
    body: `Hey there,

Thanks for signing up for GitHub! Before we get started, we need to verify your email address.

Click the link below to verify your email:
https://github.com/users/confirmation/verify_email/abc123

This link will expire in 24 hours.

If you didn't create a GitHub account, you can ignore this email.

Thanks,
The GitHub Team
github.com`,
    indicators: [],
    difficulty: 'Easy',
  },
  {
    id: 3,
    type: 'phishing',
    from: 'it-support@company-helpdesk.net',
    subject: 'Action Required: Password Expiry Notice',
    body: `Dear Employee,

Your network password will expire in 2 hours. To avoid losing access to company systems, please update your password immediately.

Click here to update: http://company-helpdesk.net/password-reset

Enter your current username and password to authenticate, then choose a new password.

IT Support Team
Company Helpdesk`,
    indicators: [
      'External domain "company-helpdesk.net" — not a company internal domain',
      'Artificial urgency: "2 hours"',
      'Asks for current password — IT never needs your current password',
      'Generic "IT Support Team" with no contact details',
      'No company branding or official signature',
    ],
    difficulty: 'Medium',
  },
  {
    id: 4,
    type: 'legitimate',
    from: 'noreply@amazon.co.uk',
    subject: 'Your Amazon order #204-1234567 has shipped',
    body: `Hello,

Your order has been dispatched and is on its way!

Order #204-1234567
Item: Wireless Keyboard
Estimated delivery: Tomorrow by 9pm

Track your package:
https://www.amazon.co.uk/progress-tracker/package/ref=pe_27063361

If you have questions about your order, visit our Help pages at:
https://www.amazon.co.uk/help

Thank you for shopping with us.
Amazon.co.uk`,
    indicators: [],
    difficulty: 'Medium',
  },
  {
    id: 5,
    type: 'phishing',
    from: 'microsoft-support@outlook-verify365.com',
    subject: 'Your Microsoft 365 subscription is about to expire',
    body: `Dear Microsoft User,

Your Microsoft 365 subscription expires TODAY. To continue using Word, Excel, and Outlook without interruption, you must renew immediately.

Special offer: Renew now for only £1.99/month (regular price £9.99)

CLICK HERE TO RENEW: http://ms365-renew-offer.com/special

Enter your Microsoft account credentials and payment details to activate your discounted renewal.

Microsoft Support`,
    indicators: [
      'Sender domain "outlook-verify365.com" is not microsoft.com',
      'Too-good-to-be-true offer: £1.99 vs £9.99',
      'Urgency: "expires TODAY"',
      'Suspicious renewal link: ms365-renew-offer.com',
      'Asks for credentials AND payment on same page',
      'No personalisation — "Dear Microsoft User"',
    ],
    difficulty: 'Hard',
  },
  {
    id: 6,
    type: 'legitimate',
    from: 'security@google.com',
    subject: 'New sign-in to your Google Account',
    body: `Hi,

Your Google Account was just signed in to from a new device.

Device: Windows PC
Location: London, UK
Time: Today at 14:32 GMT

If this was you, you don't need to do anything.

If you don't recognise this sign-in, check your account activity at:
https://myaccount.google.com/security

Google will never ask for your password in an email.

The Google Accounts team`,
    indicators: [],
    difficulty: 'Hard',
  },
];
