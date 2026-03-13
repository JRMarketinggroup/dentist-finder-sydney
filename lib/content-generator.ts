// Content generation utilities for suburb pages
// Uses template rotation to avoid duplicate content across 300+ pages

const introTemplates = [
  (suburb: string) =>
    `Looking for a reliable dentist in ${suburb}? Whether you need a routine check-up, emergency dental care, or cosmetic treatments, finding the right dental professional close to home makes all the difference. Residents of ${suburb} and the surrounding areas deserve access to quality dental care that fits their schedule and budget. A local dentist in ${suburb} understands the needs of the community and can provide personalised care for the whole family. From preventive treatments to advanced procedures, the right dental practice will keep your smile healthy for years to come. We help you connect with trusted dental professionals in your area so you can book with confidence.`,

  (suburb: string) =>
    `Finding quality dental care in ${suburb} doesn't have to be difficult. Whether you're looking for a family-friendly practice, need urgent dental attention, or want to explore cosmetic options, there are excellent dental professionals serving the ${suburb} community. Regular dental visits are essential for maintaining good oral health, and having a dentist close to ${suburb} means you're more likely to keep up with your appointments. From children's dentistry to advanced restorative work, local dental practices offer a comprehensive range of services. Let us help you find a dentist in ${suburb} who meets your needs and makes every visit a comfortable experience.`,

  (suburb: string) =>
    `Your search for a trusted dentist in ${suburb} starts here. Good oral health is the foundation of overall wellbeing, and having a skilled dental professional nearby makes it easier to stay on top of your dental care. The ${suburb} area is home to a range of dental services, from general check-ups and cleans through to specialist treatments like implants and orthodontics. Choosing a local dentist in ${suburb} means less travel time, easier appointment scheduling, and a practice that understands your community. We connect patients with experienced dental providers so you can get the care you need without the hassle.`,

  (suburb: string) =>
    `Searching for a dentist near ${suburb}? You've come to the right place. Access to quality dental care is important for every member of your family, from toddlers to grandparents. Dental professionals in the ${suburb} area provide everything from preventive care and hygiene appointments to emergency treatments and smile makeovers. A dentist who is conveniently located near ${suburb} makes it simple to prioritise your oral health without disrupting your busy schedule. Whether you need a gentle clean, a filling, or a complete treatment plan, we'll help you find the right dental practice in your local area.`,

  (suburb: string) =>
    `Welcome to your guide to finding a dentist in ${suburb}. Maintaining regular dental appointments is one of the best things you can do for your health, and finding a practice near ${suburb} ensures you'll never have an excuse to skip a visit. Local dental clinics offer a wide range of treatments, from basic preventive care to advanced cosmetic and restorative procedures. The best dentist for you in ${suburb} is one who listens to your concerns, explains your options clearly, and provides gentle, professional care. We make it easy to connect with dental professionals in your area so you can smile with confidence.`,

  (suburb: string) =>
    `Need a dentist in ${suburb}? Finding the right dental care provider is an important decision for you and your family. A good dentist near ${suburb} will offer comprehensive services including routine examinations, professional cleaning, fillings, and more advanced treatments when needed. The convenience of having a dental practice in the ${suburb} area means shorter travel times and the ability to book appointments that work around your lifestyle. Whether you're a new patient looking for a regular dentist or need specific treatment, we can help you find a qualified dental professional close to home.`,
];

const whyLocalTemplates = [
  (suburb: string) =>
    `Choosing a dentist in ${suburb} offers significant advantages for your dental health journey. A local practice means you can easily attend regular check-ups without long commutes, making it more likely you'll maintain a consistent dental care routine. Dentists in ${suburb} are familiar with the local community and can offer flexible appointment times to suit your lifestyle. In case of a dental emergency, having a practice nearby means you can receive prompt attention when it matters most. Supporting local dental professionals also strengthens the ${suburb} community and ensures quality healthcare remains accessible to all residents.`,

  (suburb: string) =>
    `There are many benefits to visiting a dentist right here in ${suburb}. Proximity to your dental practice plays a bigger role than you might think — studies show that patients with local dentists are more likely to attend regular appointments and maintain better oral health. A ${suburb}-based dentist can provide continuity of care, building a relationship with you and your family over time. They understand the demographics and needs of the ${suburb} community, and in an emergency, you can reach them quickly. Choose local dental care in ${suburb} for convenience, consistency, and quality.`,

  (suburb: string) =>
    `Opting for a local dentist in ${suburb} is a smart choice for your oral health. When your dental practice is conveniently located in or near ${suburb}, keeping up with regular visits becomes second nature rather than a chore. Local dentists invest in their community and often go the extra mile to build lasting patient relationships. Whether you need a quick check-up on your lunch break or an emergency appointment after hours, a dentist in ${suburb} is just around the corner. Enjoy the peace of mind that comes with knowing quality dental care is always close at hand.`,
];

const faqSets = [
  (suburb: string) => [
    {
      question: `How do I find a good dentist in ${suburb}?`,
      answer: `Finding a good dentist in ${suburb} starts with checking their qualifications, reading patient reviews, and ensuring they offer the services you need. Look for a practice that is conveniently located, has flexible hours, and makes you feel comfortable. Our service helps connect you with vetted dental professionals in the ${suburb} area so you can book with confidence.`,
    },
    {
      question: `Do dentists in ${suburb} offer bulk billing?`,
      answer: `Some dental practices in ${suburb} offer bulk billing for eligible patients under the Child Dental Benefits Schedule (CDBS) and certain government programs. Many also accept all major health funds and offer gap-free treatments on selected services. Contact local dental providers in ${suburb} to confirm their billing arrangements and health fund partnerships.`,
    },
    {
      question: `What should I do in a dental emergency in ${suburb}?`,
      answer: `If you experience a dental emergency in ${suburb}, such as a knocked-out tooth, severe toothache, or broken filling, contact a local dentist immediately. Many practices in ${suburb} reserve same-day appointments for emergencies. If it's after hours, you can visit the nearest emergency dental clinic or hospital emergency department. Keep a cold compress handy and avoid aspirin for pain relief as it can increase bleeding.`,
    },
    {
      question: `How often should I visit the dentist?`,
      answer: `Most dental professionals recommend visiting the dentist every six months for a routine check-up and professional clean. However, some patients may need more frequent visits depending on their oral health needs. Regular appointments help catch issues early, prevent serious problems, and keep your teeth and gums in great condition. Your dentist in ${suburb} can advise on the ideal schedule for you.`,
    },
    {
      question: `Are there dentists in ${suburb} that see children?`,
      answer: `Yes, many dental practices in ${suburb} welcome children and offer family-friendly services. Paediatric dentistry focuses on the unique needs of younger patients, from first tooth check-ups to orthodontic assessments. Look for a ${suburb} dentist who has experience with children and creates a calm, welcoming environment to help kids feel at ease during their visit.`,
    },
    {
      question: `What cosmetic dental treatments are available in ${suburb}?`,
      answer: `Dental practices in ${suburb} typically offer a range of cosmetic treatments including professional teeth whitening, porcelain veneers, dental bonding, and clear aligners like Invisalign. Whether you want a brighter smile or need to correct chips and gaps, a cosmetic dentist in ${suburb} can discuss your options and create a personalised treatment plan to achieve your goals.`,
    },
  ],

  (suburb: string) => [
    {
      question: `How do I choose the right dentist in ${suburb}?`,
      answer: `When choosing a dentist in ${suburb}, consider factors like location, available services, patient reviews, and whether the practice accepts your health fund. A good dentist should make you feel at ease, explain procedures clearly, and offer a range of treatments from preventive care to cosmetic options. We can help match you with a suitable dental professional in ${suburb}.`,
    },
    {
      question: `Is bulk billing available at dental clinics in ${suburb}?`,
      answer: `Bulk billing at dental clinics in ${suburb} is available for eligible patients, particularly children aged 2–17 under the Child Dental Benefits Schedule. Some practices also offer pensioner discounts and accept DVA cards. It's best to call ahead and ask about bulk billing options and payment plans available at dental practices in ${suburb}.`,
    },
    {
      question: `What counts as a dental emergency in ${suburb}?`,
      answer: `A dental emergency in ${suburb} can include severe toothache, a knocked-out or broken tooth, lost crown or filling, swelling, or infection. If you're experiencing any of these, contact a dentist in ${suburb} as soon as possible. Many local practices offer emergency appointments during business hours, and some provide after-hours emergency contact numbers for urgent situations.`,
    },
    {
      question: `How often should I get a dental check-up in ${suburb}?`,
      answer: `Dentists generally recommend check-ups every six months, though your ${suburb} dentist may suggest a different frequency based on your individual oral health. Regular visits allow early detection of decay, gum disease, and other issues. Consistent check-ups with your local dentist help maintain your oral health and can save you from more costly treatments down the track.`,
    },
    {
      question: `Do ${suburb} dentists offer services for kids?`,
      answer: `Many dentists in ${suburb} provide dedicated children's dental services, including check-ups, fissure sealants, fluoride treatments, and early orthodontic assessments. Finding a child-friendly dentist in ${suburb} who is patient and experienced with young patients can help establish positive dental habits from an early age. Ask about family appointment blocks for added convenience.`,
    },
    {
      question: `Can I get teeth whitening in ${suburb}?`,
      answer: `Yes, professional teeth whitening is widely available at dental practices in ${suburb}. Options include in-chair whitening for immediate results and take-home whitening kits for gradual brightening. Professional whitening performed by a ${suburb} dentist is safer and more effective than over-the-counter products. Your dentist can recommend the best approach based on your teeth and desired results.`,
    },
  ],

  (suburb: string) => [
    {
      question: `What should I look for in a ${suburb} dentist?`,
      answer: `When searching for a dentist in ${suburb}, prioritise qualifications, experience, and patient comfort. Check online reviews, ask about their range of services, and ensure the practice is clean and well-equipped. A good ${suburb} dentist will take time to discuss your treatment options and won't pressure you into unnecessary procedures. Convenience of location and appointment availability are also important factors.`,
    },
    {
      question: `Are there affordable dentists in ${suburb}?`,
      answer: `There are dental practices in ${suburb} catering to various budgets. Many offer payment plans, accept major health funds for gap-free claims on selected treatments, and provide competitive pricing on routine services. Some ${suburb} dental clinics also offer new patient specials or discounted check-up and clean packages. Don't hesitate to ask about pricing when you call to book.`,
    },
    {
      question: `What do I do if I have a toothache in ${suburb}?`,
      answer: `If you have a toothache in ${suburb}, rinse your mouth with warm salt water, use over-the-counter pain relief, and contact a local dentist promptly. A toothache can indicate decay, infection, or other issues that need professional attention. Many dental practices in ${suburb} can accommodate same-day or next-day appointments for patients in pain, so don't delay seeking treatment.`,
    },
    {
      question: `How often should adults visit the dentist?`,
      answer: `Adults should typically visit the dentist every six months for preventive care, including a check-up, clean, and any necessary X-rays. If you have existing dental issues or are at higher risk for gum disease, your dentist in ${suburb} may recommend more frequent visits. Regular dental care helps prevent small problems from becoming major — and expensive — issues.`,
    },
    {
      question: `Is there a family dentist in ${suburb}?`,
      answer: `Yes, many dental practices in ${suburb} cater to the whole family, from young children through to seniors. A family dentist in ${suburb} provides a convenient one-stop solution for all your household's dental needs. Services typically range from children's check-ups and preventive care to adult restorative work and cosmetic treatments.`,
    },
    {
      question: `What cosmetic dentistry options are available near ${suburb}?`,
      answer: `Cosmetic dentistry near ${suburb} includes teeth whitening, veneers, dental bonding, crown and bridge work, and clear aligner therapy. These treatments can address staining, chips, gaps, and misalignment to give you a confident smile. Consult with a cosmetic dentist in ${suburb} to explore which options are best suited to your needs and budget.`,
    },
  ],
];

// Deterministic hash for consistent template selection per suburb
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return Math.abs(hash);
}

export function generateSuburbContent(suburb: string) {
  const hash = hashString(suburb);

  const introFn = introTemplates[hash % introTemplates.length];
  const whyLocalFn = whyLocalTemplates[hash % whyLocalTemplates.length];
  const faqFn = faqSets[hash % faqSets.length];

  return {
    intro: introFn(suburb),
    whyLocal: whyLocalFn(suburb),
    faqs: faqFn(suburb),
  };
}

export function generateMetaDescription(suburb: string): string {
  const templates = [
    `Looking for a dentist in ${suburb}? We connect you with trusted local dental professionals for check-ups, emergency care, cosmetic treatments & more. Book today.`,
    `Find a quality dentist in ${suburb}, Sydney. From routine check-ups to emergency dental care, we match you with experienced local dental professionals near you.`,
    `Need a dentist near ${suburb}? Discover local dental services including general, cosmetic & emergency dentistry. Get matched with a trusted ${suburb} dentist today.`,
  ];
  const hash = hashString(suburb);
  return templates[hash % templates.length];
}

export const services = [
  {
    title: "General Check-ups & Cleans",
    description:
      "Regular dental examinations and professional cleaning to maintain your oral health and catch problems early.",
    icon: "check-circle",
  },
  {
    title: "Teeth Whitening",
    description:
      "Professional whitening treatments to brighten your smile safely and effectively with long-lasting results.",
    icon: "sparkles",
  },
  {
    title: "Emergency Dental",
    description:
      "Urgent dental care for toothaches, broken teeth, lost fillings and other dental emergencies when you need it most.",
    icon: "bolt",
  },
  {
    title: "Cosmetic Dentistry",
    description:
      "Transform your smile with veneers, bonding, and other cosmetic treatments tailored to your goals.",
    icon: "star",
  },
  {
    title: "Children's Dentistry",
    description:
      "Gentle, friendly dental care for kids of all ages in a welcoming environment that puts young patients at ease.",
    icon: "heart",
  },
  {
    title: "Dental Implants & Orthodontics",
    description:
      "Restore missing teeth with implants or straighten your smile with braces and clear aligners like Invisalign.",
    icon: "puzzle",
  },
];
