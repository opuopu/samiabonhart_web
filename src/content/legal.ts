// Draft legal text from the client's prototype (makora-demo.html, v9).
// Copied word for word. Placeholders in [brackets] are for the client's lawyer.
// To swap in the lawyer's final text: replace the title, intro and sections of a page below.
// The URL of each page is its key (/terms, /privacy, /guidelines, /creator-terms, /refunds).
export type LegalSlug = "terms" | "privacy" | "guidelines" | "creator-terms" | "refunds";

export type LegalPage = {
  title: string;
  intro: string;
  sections: { heading: string; body: string }[];
};

export const legalPages: Record<LegalSlug, LegalPage> = {
  "terms": {
    "title": "Terms of Service",
    "intro": "Last updated: [date]. These terms are a contract between you and [Company legal name] (\"Makora\", \"we\", \"us\"). Please read them carefully.",
    "sections": [
      {
        "heading": "1. What Makora is",
        "body": "Makora is a platform that helps people who want to start making content (\"Clients\") find nearby creators (\"Creators\") who make content for them, with them, or teach them. We provide the app, the booking tools and payment handling. We are not a party to the agreement between a Client and a Creator for a session, and Creators are independent people, not our employees."
      },
      {
        "heading": "2. Who can use it",
        "body": "You must be at least 18 years old and able to form a binding contract. You must give accurate information and keep your login secure. You are responsible for everything done through your account. One person, one account, unless we allow a Client and Creator profile to be linked to the same person."
      },
      {
        "heading": "3. Client and Creator accounts",
        "body": "One account can be used as a Client, a Creator, or both. To use the Creator side you must complete your profile, verify your identity and add payout details. We may refuse, suspend or remove any account that does not meet these requirements."
      },
      {
        "heading": "4. Bookings",
        "body": "A booking begins when a Client sends a request. Sending a request places a hold on the Client’s card, not a charge. The time the Creator has to accept or decline is shown on each request and depends on how soon the session starts, from 20 minutes to 12 hours. If the Creator declines or does not answer in time, the hold is released and the Client is not charged. Only one active booking per Client at a time. Times, prices and locations are agreed in the app."
      },
      {
        "heading": "5. Payments and fees",
        "body": "Clients pay in the app. We hold the payment until the session is complete. After the Creator delivers, the Client has 48 hours to approve or raise an issue. If the Client does nothing, the payment is released automatically. Creators receive 90% of the session price and Makora keeps 10% as a service fee. Payouts normally arrive within 24 to 48 hours after release, depending on your bank and payment provider. Payments are processed by [payment provider, for example Stripe], whose terms also apply. Prices are shown in [currency] and may include taxes where required."
      },
      {
        "heading": "6. Cancellations and refunds",
        "body": "Our Refund Policy forms part of these terms. In summary: if a Client cancels 48 hours or more before the session, the Client receives credit minus the 10% service charge. If a Client cancels under 48 hours before, the Client receives 50% back and the Creator keeps 50%. Once a session has started it cannot be cancelled. If a Creator cancels or does not show up, the Client is refunded in full."
      },
      {
        "heading": "7. Check-in code",
        "body": "Each booking has a 4-digit code that the Client shares in person to confirm the meeting. Do not share the code before you meet. After 3 wrong tries the check-in is locked and you must contact support."
      },
      {
        "heading": "8. Keep it in the app",
        "body": "You agree not to arrange, take or pay for sessions outside Makora that you found through Makora, and not to share phone numbers, emails, social handles, links or payment details in chat, bios, notes or names. Doing so may void protections (including refunds and dispute help), and we may suspend or remove your account."
      },
      {
        "heading": "9. Content and ownership",
        "body": "Creators own the content they create. When a Client pays for a session, the Creator gives the Client a licence to use the delivered content as set out in the Creator Agreement. Creators may show their work in their portfolio unless the Client opted out at booking. You are responsible for the content you upload and confirm you have the rights to it. You give us a licence to host, display and promote your profile and portfolio inside and for the app."
      },
      {
        "heading": "10. Safety",
        "body": "Meeting people in person carries risk. You are responsible for your own safety: meet in public places, tell a friend, and follow our Safety Center tips. In an emergency contact local emergency services first. You agree to follow our Community Guidelines. We do not guarantee any Client or Creator and cannot control what happens during a meet-up."
      },
      {
        "heading": "11. Reviews",
        "body": "Reviews can only be left after a paid, completed booking. Reviews must be honest and follow our Community Guidelines. We may remove reviews that are fake, abusive or off-topic. Creators may reply to a review but cannot delete it."
      },
      {
        "heading": "12. Perks and partner offers",
        "body": "If we offer perks or discounts from partners, they are provided by those partners on their terms and may change or end at any time."
      },
      {
        "heading": "13. Suspension and ending your account",
        "body": "You can delete your account in the app unless a booking is open or a payout is pending. We may suspend or end accounts that break these terms, create safety risks, or abuse the app, and we may withhold payouts where needed to cover refunds, chargebacks or investigations, as the law allows."
      },
      {
        "heading": "14. Disclaimers",
        "body": "The app is provided \"as is\" and \"as available\". To the extent the law allows, we do not promise the app will always work, be error-free, or that any session will meet your expectations."
      },
      {
        "heading": "15. Limits on our liability",
        "body": "To the extent the law allows, we are not liable for indirect or consequential losses, or for harm arising from a meet-up between users. Our total liability for any claim is limited to the fees you paid to us in the 12 months before the claim, or [amount], whichever is greater. Nothing here limits liability that cannot be limited by law."
      },
      {
        "heading": "16. Disputes and governing law",
        "body": "These terms are governed by the laws of [jurisdiction]. Before bringing a claim, please contact us so we can try to resolve it. [Lawyer to decide: courts of [place] OR binding arbitration with class-action waiver.]"
      },
      {
        "heading": "17. Changes",
        "body": "We may update these terms. If a change is material we will tell you in the app or by email before it takes effect. Continuing to use the app after that means you accept the changes."
      },
      {
        "heading": "18. Contact",
        "body": "Questions: [support email]. Address: [company address]."
      }
    ]
  },
  "privacy": {
    "title": "Privacy Policy",
    "intro": "Last updated: [date]. This explains what information [Company legal name] collects, how we use it and your choices.",
    "sections": [
      {
        "heading": "1. Information we collect",
        "body": "Account details: name, email, password (stored securely), date of birth. Profile details: photo, bio, city, interests, portfolio, prices and availability. Identity verification for Creators: handled by our verification provider, [provider]. We keep only the result (verified or not), not images of your ID. Location: your approximate location, or the city you enter, to show nearby people and bookings. Payments: handled by [payment provider]. We do not store full card numbers. Booking and messages: bookings, in-app chat, reviews and check-in records. Device and usage data: device type, app version, crash and usage information, and notification settings."
      },
      {
        "heading": "2. How we use it",
        "body": "To run the app and match people nearby; to process bookings and payments; to verify Creators and prevent fraud; to keep people safe, enforce our rules and resolve disputes; to send booking notifications and important notices; to improve and secure the app; and to meet legal duties. Marketing messages are only sent if you agree, and you can opt out at any time."
      },
      {
        "heading": "3. Location",
        "body": "We use your location to show nearby Creators or bookings. We do not share your exact spot with other users. A meeting place is shared only with the person you have a confirmed booking with, and only as needed for that session. You can turn location off in your device settings and enter a city instead."
      },
      {
        "heading": "4. Who we share it with",
        "body": "Other users: only what you choose to show on your profile, and booking details with the other person in your booking. Service providers who work for us: payments, identity verification, cloud hosting, maps, email and notifications, analytics, and support tools, under contracts that limit their use. Authorities or others: where the law requires, to protect safety, or in a sale or reorganisation of the company. We do not sell your personal information."
      },
      {
        "heading": "5. How long we keep it",
        "body": "We keep information while your account is active and for as long as needed for legal, tax, safety and dispute purposes. Booking and payment records are kept for [period]. When you delete your account we delete or anonymise your information, except what we must keep."
      },
      {
        "heading": "6. Your rights and choices",
        "body": "Depending on where you live you may have rights to access, correct, delete or export your information, to object to or limit some uses, and to withdraw consent. You can manage most of this in the app (Privacy settings) or by contacting us at [privacy email]. You may also complain to your local data protection authority."
      },
      {
        "heading": "7. Children",
        "body": "Makora is for people 18 and over. We do not knowingly collect information from anyone under 18. If we learn we have, we will delete it."
      },
      {
        "heading": "8. Security",
        "body": "We use industry-standard safeguards, including encryption in transit. No system is perfectly secure. Keep your password private and contact us if you think your account has been accessed by someone else."
      },
      {
        "heading": "9. International transfers",
        "body": "Your information may be processed in countries other than where you live. Where required, we use legal safeguards for those transfers. [Lawyer to confirm for launch country.]"
      },
      {
        "heading": "10. Changes and contact",
        "body": "We may update this policy and will notify you of material changes. Contact: [privacy email], [company address]."
      }
    ]
  },
  "guidelines": {
    "title": "Community Guidelines",
    "intro": "These rules keep Makora safe and welcoming. Breaking them can lead to removal of content, suspension or a permanent ban.",
    "sections": [
      {
        "heading": "Be respectful",
        "body": "No harassment, bullying, hate speech, threats or discrimination based on race, ethnicity, religion, gender, sexual orientation, disability, age or any other protected trait. Flirting is fine as a content style. Unwanted advances are not."
      },
      {
        "heading": "Be honest",
        "body": "Use your real identity and real photos. Do not impersonate anyone, fake reviews, inflate your work or misrepresent what you offer."
      },
      {
        "heading": "Keep it safe",
        "body": "Meet in public places. Tell a friend. Never pressure anyone to go somewhere private. No weapons, drugs or illegal activity. Report anyone who makes you feel unsafe. If you are in danger, contact local emergency services first."
      },
      {
        "heading": "Keep it in the app",
        "body": "No sharing of phone numbers, emails, social handles or links in chat, bios, names or notes, and no taking bookings or payments off the app. This protects both sides, including refunds and dispute help."
      },
      {
        "heading": "Respect consent and privacy",
        "body": "Get permission before filming or photographing a person, especially in private spaces. Do not film children or bystanders who have not agreed. Do not share anyone's private details or the check-in code before you meet."
      },
      {
        "heading": "No sexual or harmful content",
        "body": "No nudity, sexually explicit content, sexual services, or content that exploits or endangers anyone. Zero tolerance for anything involving minors."
      },
      {
        "heading": "Respect creative work",
        "body": "Only upload and deliver content you own or have the right to use. No copying other people's work or using music, footage or brands without permission."
      },
      {
        "heading": "Show up and communicate",
        "body": "Reply on time, arrive on time, and tell the other person early if plans change. Repeated no-shows or last-minute cancellations can lead to restrictions."
      },
      {
        "heading": "Reviews",
        "body": "Leave honest reviews about your experience only. No review swapping, threats or paying for reviews."
      },
      {
        "heading": "What happens if rules are broken",
        "body": "We may remove content, warn you, limit features, withhold payouts where permitted, suspend or permanently remove your account, and report serious cases to the authorities. You can appeal by contacting support. Report problems in the app with the Report button."
      }
    ]
  },
  "creator-terms": {
    "title": "Creator Agreement",
    "intro": "Last updated: [date]. This agreement applies to you when you use Makora as a Creator, in addition to the Terms of Service.",
    "sections": [
      {
        "heading": "1. Independent creator",
        "body": "You are an independent creator, not an employee, partner or agent of [Company legal name]. You decide your prices, availability and how you do your work, within our rules. You are responsible for your own equipment, insurance, taxes, permits and any licences needed for your work."
      },
      {
        "heading": "2. Getting started",
        "body": "To go online and accept jobs you must be 18 or over and complete your profile, identity verification and payout details. We may re-verify you at any time. Everything you tell us must be accurate."
      },
      {
        "heading": "3. Prices and fees",
        "body": "You set your own prices (minimum $15 per offer). Makora keeps a 10% service fee from each completed booking, and you receive the remaining 90%. Payment processing costs are covered by us. You are responsible for taxes on your earnings; we may collect tax details and report earnings where the law requires."
      },
      {
        "heading": "4. Accepting and doing jobs",
        "body": "The time you have to accept or decline a request is shown on each request and depends on how soon the session starts, from 20 minutes to 12 hours. Once you accept you commit to the date, time and place. Use the check-in code to start the session in person. If you cannot attend, cancel as early as possible. Cancelling or not showing up may affect your rating, badge and account, and the Client receives a full refund."
      },
      {
        "heading": "5. Delivering content and getting paid",
        "body": "Deliver the agreed content through the app. Clients see a preview first, and full files are unlocked when payment is released. The Client has 48 hours to approve or raise an issue, after which payment is released automatically. Payouts usually arrive in 24 to 48 hours. Payments may be held or reversed in cases of fraud, refunds, chargebacks or rule breaches. New creators may have a reserve held against disputes."
      },
      {
        "heading": "6. Cancellation by clients",
        "body": "If a Client cancels 48 hours or more before the session, you receive no payment. If a Client cancels under 48 hours before, you keep 50% of the session price (less the service fee). If a Client does not show up, [lawyer to confirm: treat as under-48-hour cancellation]."
      },
      {
        "heading": "7. Your content and the Client's licence",
        "body": "You own the content you create. When the Client's payment is released, you give the Client a non-exclusive, [perpetual / worldwide] licence to use the delivered content for [personal and business social media and marketing]. You may keep a copy and show the work in your portfolio unless the Client opted out at booking. You promise you own or have rights to everything you deliver, and that it does not infringe anyone's rights."
      },
      {
        "heading": "8. People you film",
        "body": "Get permission from anyone who is clearly featured. Do not film children or private spaces without consent from a parent or the owner. You are responsible for following local laws on filming and privacy."
      },
      {
        "heading": "9. Keep it in the app",
        "body": "You will not take Clients off the app to avoid the service fee, and you will not share contact details or take payments outside the app. Doing so can lead to removal and withheld payouts."
      },
      {
        "heading": "10. Trusted badge",
        "body": "The Trusted badge is earned through completed, verified bookings and good standing. We may change the criteria, and remove the badge for abuse, fake bookings or rule breaches."
      },
      {
        "heading": "11. Safety",
        "body": "Meet in public places where possible and use the in-app Safety tools. You may decline or end a session if you feel unsafe and tell us right away."
      },
      {
        "heading": "12. Ending this agreement",
        "body": "You may stop being a Creator at any time, after finishing open bookings. We may suspend or end your access for breaches. Payouts owed will be paid after deducting any refunds or amounts you owe, as the law allows."
      },
      {
        "heading": "13. Liability and insurance",
        "body": "You are responsible for your own conduct and for any damage or injury you cause. We recommend you hold suitable insurance. Section 15 of the Terms of Service also applies."
      }
    ]
  },
  "refunds": {
    "title": "Refund Policy",
    "intro": "Last updated: [date]. How cancellations, refunds and payment releases work. The Terms of Service also apply.",
    "sections": [
      {
        "heading": "How your money is handled",
        "body": "When you book, your payment is held by Makora and is not paid to the Creator until the session is complete and you approve (or 48 hours pass)."
      },
      {
        "heading": "Creator declines or does not reply",
        "body": "Sending a request places a hold on your card, not a charge. If the Creator declines, or does not answer in time (the time to answer is shown on each request and is from 20 minutes to 12 hours), the hold is released and you are not charged."
      },
      {
        "heading": "You cancel 48 hours or more before",
        "body": "You receive Makora credit for the amount paid, minus the 10% service charge."
      },
      {
        "heading": "You cancel under 48 hours before",
        "body": "You receive 50% of the amount back. The Creator keeps the other 50%, less our service fee."
      },
      {
        "heading": "After the session has started",
        "body": "Sessions cannot be cancelled once started. If something went wrong, use Report a problem within 48 hours."
      },
      {
        "heading": "Creator cancels or does not show up",
        "body": "You are refunded in full. We may also give you a small credit as a goodwill gesture, at our choice."
      },
      {
        "heading": "Problems with the content",
        "body": "After delivery you have 48 hours to approve or report an issue. If you report an issue, payment stays on hold while we review the chat, check-in and delivery records. We may refund fully, partly or release payment to the Creator. Our decision is based on the evidence. Content that has been delivered and not reported within 48 hours is treated as accepted."
      },
      {
        "heading": "Technical or safety problems",
        "body": "If we cannot deliver the service because of an app problem, or a session ends early for a safety reason, we will refund or credit you fairly."
      },
      {
        "heading": "Off-app deals",
        "body": "Sessions arranged or paid outside Makora are not covered by this policy."
      },
      {
        "heading": "How and when refunds arrive",
        "body": "Refunds go back to the original payment method and usually take [5 to 10] business days to show, depending on your bank. Credit appears in your account straight away."
      },
      {
        "heading": "Chargebacks",
        "body": "Please contact us before disputing a payment with your bank. If a chargeback is filed, we may share booking records with the payment provider and may restrict the account while it is resolved."
      },
      {
        "heading": "Contact",
        "body": "[support email]. Include your booking number."
      }
    ]
  }
};
