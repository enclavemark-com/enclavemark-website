/**
 * Legal page content (English).
 *
 * DRAFT: written to cover what Google Play, the App Store, Meta/WhatsApp and payment gateways
 * look for, under Indian law (IT Act 2000, DPDP Act 2023, Consumer Protection Act 2019).
 * It must be reviewed by a qualified professional before publishing, and business choices
 * (refund windows, retention periods, fees) confirmed by Enclavemark.
 *
 * Markup: [link text](/path or mailto:) for links, **bold** for emphasis.
 * Tokens replaced at render time: {email} {supportEmail} {grievanceEmail} {legalName} {site} {address}
 */

export type LegalSection = { title: string; paragraphs?: string[]; list?: string[]; after?: string[] };
export type LegalDoc = { intro: string[]; sections: LegalSection[] };
export type LegalKey = "privacy" | "terms" | "refund" | "deletion" | "partnerTerms" | "adPolicy";

export const legal: Record<LegalKey, LegalDoc> = {
  privacy: {
    intro: [
      "This Privacy Policy explains how {legalName} (\"Enclavemark\", \"we\", \"us\") collects, uses, shares and protects personal data when you use the Enclavemark mobile apps, the website {site} and related services (together, the \"Services\").",
      "Enclavemark is used by Resident Welfare Associations (RWAs) and housing societies to manage their community. When we process data about residents, visitors and staff on behalf of a society, the society decides why and how that data is used, and we act on its instructions. When we process data for our own purposes, such as website enquiries, partner applications and advertiser enquiries, we are responsible for it.",
    ],
    sections: [
      {
        title: "1. Data we collect",
        paragraphs: ["The data we collect depends on how you use the Services:"],
        list: [
          "**Residents and committee members:** name, flat or unit number, phone number, email address, profile photo, family members and household staff you add, vehicle details, documents uploaded to the society (such as lease or ownership papers), complaints, requests, posts, votes and bookings.",
          "**Visitors and delivery partners:** name, phone number, photo (where the society uses it), vehicle number, purpose of visit, the flat being visited, and entry and exit times recorded at the gate.",
          "**Staff biometric and attendance data:** where a society enables biometric check-in, a fingerprint or face template of society staff and household help, together with attendance records. Biometric data is collected only with the person’s consent, used only for attendance and access, and never used for advertising.",
          "**Payment data:** amounts, invoices, receipts, transaction references and payment status. Payments are processed by our payment gateway partner. We do not store your full card number, CVV, UPI PIN or net-banking password.",
          "**Service providers (partners):** name, business name, service category, areas served, experience, phone and WhatsApp number, email, website or social media links, portfolio, verification documents, and reviews from residents.",
          "**Advertisers:** business name, contact person, designation, phone, email, industry, target locations, campaign details and billing information.",
          "**Website visitors:** details you submit in our forms (name, role, society, city, number of flats, phone, email, preferred language and message) and, if you accept cookies, analytics data such as pages visited, device type and approximate location.",
          "**Technical data:** app version, device identifiers, crash logs and push-notification tokens, used to keep the Services working and secure.",
        ],
      },
      {
        title: "2. How we use data",
        list: [
          "To run society operations: visitor approvals, gate logs, billing and payments, accounts, complaints, notices, voting, facility bookings and the services directory.",
          "To create accounts, send sign-in details and provide support.",
          "To verify service providers and show their listings to residents.",
          "To respond to demo, quote, partner and advertiser enquiries.",
          "To show advertising in the app (see section 4).",
          "To keep the Services secure, prevent fraud and misuse, and meet legal obligations.",
          "To understand how the website and app are used so we can improve them (only with your consent for website cookies).",
        ],
      },
      {
        title: "3. Legal basis",
        paragraphs: [
          "We process personal data under the Digital Personal Data Protection Act, 2023 and other applicable Indian laws, on the basis of your consent, for legitimate uses permitted by law, or on the instructions of your society. You can withdraw consent at any time by contacting us; this does not affect processing that took place before withdrawal.",
        ],
      },
      {
        title: "4. Advertising",
        paragraphs: [
          "The Enclavemark app may show relevant, society-friendly promotions, such as sponsored listings in Services, banners and clearly marked sponsored notice-board posts. Ads may be targeted at the level of a society or a city.",
          "**We never sell residents’ personal data to advertisers, and we do not share your name, phone number, email or flat number with them.** Advertisers receive only aggregated, non-identifying campaign results such as how many times an ad was seen or tapped. Biometric data, payment data and documents are never used for advertising. See our [Advertising Policy](/advertising-policy).",
        ],
      },
      {
        title: "5. Who we share data with",
        list: [
          "**Your society:** committee members and authorised staff see the data they need to manage the society. Guards see visitor and gate information.",
          "**Residents of your society:** limited information you choose to share, such as community posts, marketplace listings or a service listing.",
          "**Service providers who work for us:** cloud hosting, SMS, email and WhatsApp messaging, payment gateways, analytics and customer support tools, all bound to protect your data.",
          "**Authorities:** when required by law, court order or to protect the safety of people.",
        ],
        after: ["We do not sell personal data."],
      },
      {
        title: "6. How long we keep data",
        list: [
          "Resident and committee account data: while the account is active, and deleted within 90 days after the account is closed or the society stops using Enclavemark, except as listed below.",
          "Visitor and gate logs: up to 12 months, or a shorter period set by the society.",
          "Biometric templates: deleted within 30 days after the person leaves the society’s staff, withdraws consent or the society stops using biometric check-in.",
          "Payment, invoice and accounting records: up to 8 years, as required by Indian tax and accounting laws.",
          "Partner and advertiser records: for as long as the listing or campaign is active, and up to 24 months after our last contact.",
          "Website enquiries: up to 24 months after our last contact.",
          "Backups are overwritten on a rolling basis within 90 days.",
        ],
      },
      {
        title: "7. Security",
        paragraphs: [
          "We use encryption in transit (HTTPS), access controls, activity logs and regular reviews to protect data. No system is perfectly secure; if a breach affects your data, we will notify you and the authorities as required by law.",
        ],
      },
      {
        title: "8. Your rights",
        paragraphs: [
          "You can ask to access, correct, update or delete your personal data, withdraw consent, or nominate someone to act for you. Many details can be updated in the app under Profile. For deletion, see [Data Deletion](/data-deletion). For data held on behalf of your society, we may need to involve the society committee.",
        ],
      },
      {
        title: "9. Children",
        paragraphs: [
          "Accounts are meant for adults. A parent or guardian may add children as household members; this data is used only for society operations such as gate access.",
        ],
      },
      {
        title: "10. Cookies",
        paragraphs: [
          "Our website uses essential cookies to work (for example, to remember your language). With your permission, we also use analytics cookies (Google Analytics) and the Meta Pixel to measure visits and our advertising. You can accept or decline in the cookie notice and change your choice by clearing your browser storage.",
        ],
      },
      {
        title: "11. Grievance officer and contact",
        paragraphs: [
          "For questions or complaints about your personal data, contact our Grievance Officer at [{grievanceEmail}](mailto:{grievanceEmail}). We aim to acknowledge complaints within 48 hours and resolve them within 30 days. If you are not satisfied, you may approach the Data Protection Board of India.",
          "{legalName}{address}. Email: [{email}](mailto:{email}).",
        ],
      },
      {
        title: "12. Changes",
        paragraphs: ["We may update this policy. We will post the new version here with a new date, and notify you in the app for important changes."],
      },
    ],
  },

  terms: {
    intro: [
      "These Terms of Use govern your use of the Enclavemark apps, the website {site} and related services (the \"Services\"), provided by {legalName} (\"Enclavemark\", \"we\", \"us\"). By using the Services you agree to these terms.",
    ],
    sections: [
      {
        title: "1. The Services",
        paragraphs: [
          "Enclavemark is a society management platform for Resident Welfare Associations and housing societies. It includes gate and security tools, billing and accounts, facility and maintenance management, community features, a services directory and in-app advertising. Features may change over time.",
        ],
      },
      {
        title: "2. Accounts",
        list: [
          "Your society gives you access to the app. You must provide accurate information and keep your sign-in details secure.",
          "You are responsible for activity on your account. Tell us immediately if you suspect misuse.",
          "Society committees are responsible for the information they add and for how they use resident data within the app.",
        ],
      },
      {
        title: "3. Acceptable use",
        paragraphs: ["You agree not to:"],
        list: [
          "post content that is unlawful, abusive, defamatory, obscene, hateful or that invades someone’s privacy;",
          "impersonate anyone, or misuse visitor approvals, the SOS feature or other safety tools;",
          "try to access data or accounts that are not yours, or disrupt the Services;",
          "use the Services to send spam or unauthorised advertising;",
          "copy, resell or reverse-engineer the Services.",
        ],
        after: ["We may remove content or suspend accounts that break these terms."],
      },
      {
        title: "4. Payments",
        paragraphs: [
          "Maintenance and other dues paid through the app are paid to your society. Payments are processed by our payment gateway partner, and gateway charges may apply. Questions about the amount of a bill should be raised with your society committee. Society subscriptions are billed as agreed with the committee. See our [Refund & Cancellation Policy](/refund-policy).",
        ],
      },
      {
        title: "5. Services directory and marketplace",
        paragraphs: [
          "Service providers and sellers listed in the app are independent of Enclavemark. A “Verified by the society” badge means the society or Enclavemark has carried out limited checks; it is not a guarantee. Agreements for services or goods are directly between you and the provider or seller. Use your own judgement and report any problems to us.",
        ],
      },
      {
        title: "6. Advertising",
        paragraphs: [
          "The Services may include clearly marked advertising that follows our [Advertising Policy](/advertising-policy). We are not responsible for advertisers’ products or claims.",
        ],
      },
      {
        title: "7. Intellectual property",
        paragraphs: [
          "The Enclavemark name, logo, apps and website are owned by Enclavemark. You keep ownership of content you post, and give us permission to host and display it to run the Services.",
        ],
      },
      {
        title: "8. Disclaimers and liability",
        paragraphs: [
          "We work hard to keep the Services available and accurate, but they are provided “as is”. Enclavemark is a tool that supports, and does not replace, your society’s security staff, emergency services or professional advice. To the extent permitted by law, we are not liable for indirect or consequential losses, and our total liability for any claim is limited to the fees paid to us for the Services in the 12 months before the claim.",
        ],
      },
      {
        title: "9. Suspension and termination",
        paragraphs: [
          "You can stop using the Services at any time and ask us to delete your account (see [Data Deletion](/data-deletion)). We may suspend or end access if these terms are broken, if required by law, or if your society stops using Enclavemark.",
        ],
      },
      {
        title: "10. Governing law",
        paragraphs: [
          "These terms are governed by the laws of India. Disputes are subject to the jurisdiction of the courts at the place of our registered office.",
        ],
      },
      {
        title: "11. Contact",
        paragraphs: ["Questions about these terms: [{email}](mailto:{email})."],
      },
    ],
  },

  refund: {
    intro: [
      "This policy explains cancellations and refunds for payments made through Enclavemark, the website {site} and the Enclavemark apps, provided by {legalName}.",
    ],
    sections: [
      {
        title: "1. Maintenance and society dues",
        list: [
          "Maintenance, facility booking charges and other dues paid through the app are collected on behalf of your society.",
          "Requests to cancel or refund these payments must be approved by your society committee. Once approved, we process the refund through the payment gateway.",
          "Facility bookings can be cancelled according to the rules set by your society (shown in the app at the time of booking).",
        ],
      },
      {
        title: "2. Failed or duplicate payments",
        paragraphs: [
          "If money is debited but the payment fails, or you are charged twice, the amount is usually reversed automatically by your bank or the payment gateway within 5 to 7 working days. If it is not, write to us with the transaction reference and we will follow up.",
        ],
      },
      {
        title: "3. Society subscriptions",
        list: [
          "The free pilot month has no charge and no obligation to continue.",
          "After the pilot, subscriptions are billed as per the quote accepted by the society.",
          "A society may cancel its subscription with 30 days’ written notice to {email}.",
          "For plans paid in advance, unused full months after the notice period are refunded on a pro-rata basis. Partial months are not refunded.",
        ],
      },
      {
        title: "4. Advertising and partner listings",
        list: [
          "Advertising campaigns cancelled before they start are refunded in full. Campaigns cancelled after they start are refunded for the undelivered portion, unless the campaign agreement says otherwise.",
          "Partner listing fees, if any, are refundable as described in the [Partner Terms](/partner-terms) or the written offer given to the partner.",
        ],
      },
      {
        title: "5. How to request a refund",
        paragraphs: [
          "Email [{email}](mailto:{email}) with your name, society, flat number (if any), the transaction reference and the reason. We will acknowledge your request within 2 working days. Approved refunds are made to the original payment method within 7 to 10 working days.",
        ],
      },
    ],
  },

  deletion: {
    intro: [
      "This page explains how users of the **Enclavemark** app (developer: {legalName}) can ask us to delete their account and personal data, what we delete, and what we keep.",
    ],
    sections: [
      {
        title: "How to request deletion",
        list: [
          "**By email:** write to [{supportEmail}](mailto:{supportEmail}) from the email linked to your account, with the subject “Delete my account”. Include your name, society name, flat number and registered phone number.",
          "**Through your society:** ask your society committee or manager to remove you; they can raise the request with us.",
        ],
        after: [
          "To protect your account, we confirm your identity (for example, with a call or a one-time code to your registered phone) before deleting anything. We complete deletion within 30 days of confirming the request and let you know when it is done.",
          "You can also ask us to delete specific data, such as a photo, a vehicle or a household member, without closing your account.",
        ],
      },
      {
        title: "What we delete",
        list: [
          "Your profile: name, phone number, email, photo and sign-in details.",
          "Household members, household staff and vehicles you added.",
          "Your community posts, marketplace listings and service listings.",
          "Your biometric template, if one was registered.",
        ],
      },
      {
        title: "What we keep, and for how long",
        list: [
          "Payment, invoice and accounting records: kept for up to 8 years where Indian tax and accounting laws require it.",
          "Gate and visitor logs: kept for up to 12 months (or the shorter period set by your society) for security reasons, then deleted.",
          "Complaints and requests raised with the society: kept in a form that no longer identifies you, so the society’s records stay complete.",
          "Backups: overwritten within 90 days.",
        ],
      },
      {
        title: "Questions",
        paragraphs: ["Contact [{supportEmail}](mailto:{supportEmail}). See also our [Privacy Policy](/privacy-policy)."],
      },
    ],
  },

  partnerTerms: {
    intro: [
      "These Partner Terms apply to tutors, home bakers, tiffin services, tradespeople and other service providers (\"Partners\") who list their services on Enclavemark, provided by {legalName}. They apply in addition to our [Terms of Use](/terms) and [Privacy Policy](/privacy-policy).",
    ],
    sections: [
      {
        title: "1. Applying and verification",
        list: [
          "You must be at least 18 years old and legally allowed to offer your service in India.",
          "We verify every Partner before listing. We may ask for a government ID, address proof, proof of skills or experience, references and, where a society requires it, police verification.",
          "We may decline or remove any listing at our discretion, including if information is false or incomplete.",
        ],
      },
      {
        title: "2. Your listing",
        list: [
          "Keep your listing accurate: your name, services, areas served, rates and photos.",
          "Use only photos and content you own or have permission to use.",
          "Do not post fake reviews, or ask for reviews in exchange for discounts without saying so.",
        ],
      },
      {
        title: "3. Conduct inside societies",
        list: [
          "Follow each society’s rules, including gate entry, timings and the visitor approval process.",
          "Behave professionally, honestly and respectfully with residents, guards and staff.",
          "Follow safety standards for your trade and carry the licences, permits and tools your work requires.",
          "Never ask residents for sign-in details, OTPs or payment PINs.",
        ],
      },
      {
        title: "4. Prices, payments and fees",
        list: [
          "You agree the price, timing and scope of work directly with the resident. Unless stated otherwise in the app, payment for your service is made directly between you and the resident.",
          "Any listing fee, subscription or commission charged by Enclavemark will be shared with you in writing before your listing goes live. Basic terms are confirmed during onboarding.",
          "You are responsible for your own taxes, including GST where applicable.",
        ],
      },
      {
        title: "5. Complaints",
        paragraphs: [
          "Residents can report a problem with a Partner in the app or by email. We may contact you to understand what happened. Depending on the outcome, we may warn you, pause your listing or remove it. Serious matters, such as safety concerns, may lead to immediate suspension and may be reported to the authorities.",
        ],
      },
      {
        title: "6. Liability",
        paragraphs: [
          "Partners are independent businesses, not employees or agents of Enclavemark. You are fully responsible for the services you provide, including their quality and safety, and for any loss or damage caused while delivering them. Enclavemark provides the listing platform and is not a party to your agreement with a resident.",
        ],
      },
      {
        title: "7. Resident data",
        paragraphs: [
          "Use residents’ contact details only to deliver the service they asked for. Do not share them, add them to marketing lists or contact them for unrelated purposes.",
        ],
      },
      {
        title: "8. Ending your listing",
        paragraphs: [
          "You can ask us to remove your listing at any time by writing to [{email}](mailto:{email}). We may end a listing if these terms are broken. Reviews already posted may remain in a form that does not identify the reviewer.",
        ],
      },
    ],
  },

  adPolicy: {
    intro: [
      "Enclavemark shows relevant, society-friendly promotions to residents of the societies that use our app. This policy explains which ads we accept, how we review them and how data is used. It applies to every advertiser and campaign on Enclavemark, provided by {legalName}.",
    ],
    sections: [
      {
        title: "1. Our promise to residents",
        paragraphs: [
          "**Residents’ personal data is never sold to advertisers.** Advertisers do not receive residents’ names, phone numbers, email addresses, flat numbers or any other personal details. Ads are clearly labelled as “Ad” or “Sponsored”.",
        ],
      },
      {
        title: "2. Ads we welcome",
        paragraphs: [
          "Lawful products and services that are useful to households, such as local shops and services, groceries and food, education, home and health services, and well-known consumer brands.",
        ],
      },
      {
        title: "3. Ads we do not allow",
        list: [
          "Misleading, false or exaggerated claims, including fake discounts and hidden charges.",
          "Unsafe, illegal, counterfeit or recalled products.",
          "Tobacco, alcohol, drugs and related products.",
          "Betting, gambling and lotteries.",
          "Unregistered financial schemes, chit funds, guaranteed-return investments and crypto promotions.",
          "Medical claims that are not backed by evidence, or that promise miracle cures.",
          "Adult or sexual content, weapons, and content that promotes violence or hatred.",
          "Political or religious campaigning.",
          "Ads that pretend to be official notices from the society, its committee or Enclavemark.",
          "Ads aimed at children or that encourage unsafe behaviour.",
        ],
        after: [
          "Ads must follow Indian law, including the Consumer Protection Act 2019 and the guidelines on misleading advertisements, and the ASCI Code.",
        ],
      },
      {
        title: "4. Review and approval",
        paragraphs: [
          "We review every ad before it goes live and may ask for changes or proof of claims. We may reject or remove any ad, at any time, that breaks this policy or that residents report as inappropriate. A society may also ask us not to show certain categories of ads.",
        ],
      },
      {
        title: "5. Targeting and data",
        list: [
          "Ads can be targeted by society or by city. We do not offer targeting based on sensitive data such as health, religion, caste, finances or biometric data.",
          "Campaign reports contain only aggregated numbers, such as impressions and taps.",
          "We use advertisers’ own contact and billing details only to manage their campaigns, as described in our [Privacy Policy](/privacy-policy).",
        ],
      },
      {
        title: "6. Payments and cancellations",
        paragraphs: [
          "Packages are agreed by enquiry. Cancellations and refunds follow our [Refund & Cancellation Policy](/refund-policy) unless your campaign agreement says otherwise.",
        ],
      },
      {
        title: "7. Contact",
        paragraphs: ["To advertise, see [Advertise With Us](/advertise-with-us). To report an ad, email [{email}](mailto:{email})."],
      },
    ],
  },
};
