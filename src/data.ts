import { ServiceItem, Testimonial, FAQItem } from './types';

export const CLINIC_INFO = {
  name: 'Apollo Dental',
  tagline: 'Premium Dental Care in Raipur',
  address: '123 Health Avenue, Medical Hub, Raipur, Chhattisgarh 492001',
  shortAddress: 'Gandhi Nagar, Raipur, Chhattisgarh',
  phone: '+91 98765 43210',
  displayPhone: '+91 6579013801',
  tollFree: '(800) 555-0199',
  email: 'raipur@apollodental.com',
  supportEmail: 'support@apollodental.com',
  workingHoursWeekday: 'Mon - Sat: 9:00 AM - 8:00 PM',
  workingHoursSunday: 'Sunday: Emergency / Prior Appointments Only',
  doctorName: 'Dr. Sushant Agrawal',
  doctorQualifications: 'BDS, MDS (Prosthodontics) — 15+ Years of Excellence',
  doctorRole: 'Lead Physician & Dental Surgeon',
};

export const IMAGES = {
  doctorPortrait: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1000&auto=format&fit=crop',
  clinicConsultation: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB7o75YQPWFFv_o8W66uboGnCzjT9_zCK6XI09DfeLeI3fu9MkdSz8y7LK-TOkiBqFinlOkBJ72_Cr70PGUrLI0fLR2Sj8y-rNc1Z1eMxxAbMgAG7EWpNh7LXK5h4xZLsC9yK6NXN_OZwQXQ6qGKsOv0ovI16xy7sz_gqyzl6gju1OaJXsoea7A80ZGwBj-qFdafGYC9ITe-DIkQ5OfTEbVI2-rbjW6smRIFKd4q7bXIM10yVIO9VCoNaco53RvX5WFJ0a9YkJ-R9NTBw',
  smileCosmetic: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNovapiiYeriTZJRPJbP0UPTxtnExAmcPhUh9kzaUycH_NtSNqoWdL34xncSEcnFtx5SOvBc0sIQqtsXXPq1JS4mNmGZmm9jjsGGSn2s7ilQrCaxtFDQnxv4Yjf4oqy0mKyH9b-VifC_Yr5lB1fDUKQYAldYiXrz4s2LG4r3RU65v_HaI0pp8_a4S-uFoQlAIOkVhkxhJ1DJJC2wRY4E2gi3I7w1KIjVS0y04NFXAB6vBDuG2WpOt8',
  scannerTechnology: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAY-9zx8vE6PDJEyGXvIUtCg-84tYTf4clzm7m6K3JIPZjf2YgmvQAvDpdQcoWfTnYe7RfioTDE0ai4-LN13FsJD_v5TGc28UX9TAQw4WrXXvZ6V98UNifE1iey37M0SFauuN0cDvXe0qHQvQ4WAO_jlvtjQ-sm-J79jRn81aCJoyLofx_1XW0sjj5mXa4rwiYDBMtx1eWh3Ivv7pOPbnJWESbLm2I-KBeT_WzIF_owcZzZBzaSaG8L',
  clinicOperatory: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1000&auto=format&fit=crop',
  mapRaipur: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAtGoR7uzNIjUln7Lw0jeSaG3eeA1vHdxOWn2j-LH5qxVs-GGu_hMsSRFSgzut2A1dyG3_qq67VNcFf5tSjtkb6rr0zg01Xv7358RIjrvgSAKpfNTabCAzB0bGqz7xiyjyry5cA1a4u-mFHR7AdJ4pXy91ONUJExzrRHvEJc1b6f4vMIlgxBBXBqyziEdcEM1KS1hHDXKbZzjorHNpOc_rxX7B6Evp0ZHueA54OZZWsk1oxIBaPw5I6',
  waitingBackground: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTqxGnGQgvg1KKJeac5OGdtdd79aWJi5ihWHOkjE9POjGA51dE4r84yVBte4FlOZyWmsqTEY7xqJlMdha7qpNEGOW8P7Ein_ZtO3hvHU0SkqxzTVrhwmrBKEcG9j_b8G7NT2cEPL4aGoMOqXmvYBrIm8sfl_AqKV2qjkOuPCyC7kbZeiObrV82RQVP0cUHxnyM2AFQNp733nSnv7AJsnDpFn2Z8gKmnEFpt9mtqH2SofYOIXIQyKCE',
  patient1: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDp_DUQRifHy0-KUqklLRUQe63TuL_TtSYZ1d6-OrfK_0oWh1LKnfQ49bf2YPOr88utgdhbLzsdjjZlMuGdBnl2LV6-TfrOLBzkdpxL-bnVBSfRiXjtqf3jiKtGU9vP_5GyHssMNIzk3YN8vPIKCFkzN-1SGu8JIkLyUvAtvlHPBYN58nZWONvsX95EFofWeg3S5vzEOkm43sEl0NAjLbOgAYqqGAdSi4CmZU5UO9OIBCvLB_PWVDEY',
  patient2: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7wjlukj6qtT9s2Ur-sSlcDiECZhAuDlka_QWtbg_lnJmlG2H8muT9oHvbjJNBy8IrYoYHnCf6aGTPStDSMYvPB2y-ED3PwgJXNC2CKTTmBSL9nNGnXG4iFSnxEb8xYSPio65ttTQTrq_qc9VP7BvLdA286yVUub4-GjVk6eOUPZ9Hj_H8s9IqqQT4GjwN3WTAHrGtajyD0b2QsPs2JVbCmxlQxYGg48XjGXZgoJJoUWlnbd2eeEtb',
  patient3: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWbfxVtHtjFMWG5GGlb_UHcryd2QmVeC-C_35tQ28ufqNjAsVZ-thKAngm4-5AKZ7r8sJSui9Y4ecE-PsHXxZ9soQPiSS5X_j-s4v27RWdwIohKlKxIqgLGPxG8iP8azM7BeBO500LdcD9zHfCcqUP1nFe-s5Czo6nwnldPfS4CH2FXauEOgi3a5ZDqbzQfPs6dxxZDqRrPlk_b8o75LsTQvtILTZURFQ4-cAUB2EmenGMuGMM0moR'
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'general',
    title: 'General Dentistry',
    shortDesc: 'Comprehensive exam, cleaning, and x-rays.',
    description: 'Routine checkups, cleanings, and preventative care to maintain optimal oral health. We focus on early detection and comprehensive maintenance.',
    icon: 'dentistry',
    benefits: ['Early cavity detection', 'Tartar & plaque removal', 'Periodontal gum health analysis', 'Digital low-radiation X-rays'],
    features: ['Comprehensive Exams', 'Professional Cleanings', 'Oral Cancer Screenings'],
    duration: '45 - 60 mins',
    popular: true
  },
  {
    id: 'cosmetic',
    title: 'Cosmetic Care',
    shortDesc: 'Professional laser whitening, porcelain veneers & smile design.',
    description: 'Transform your smile with our premium aesthetic treatments. From subtle enhancements to complete smile makeovers, we blend art and science.',
    icon: 'sentiment_satisfied',
    benefits: ['Noticeably whiter teeth in 1 session', 'Custom natural porcelain shells', 'Digitally previewed smile simulations', 'Conservative enamel preservation'],
    features: ['Professional Whitening', 'Porcelain Veneers', 'Invisible Aligners', 'Bonding & Contouring'],
    duration: '60 - 90 mins',
    popular: true
  },
  {
    id: 'implants',
    title: 'Dental Implants',
    shortDesc: 'Permanent, natural-looking tooth replacements with 3D precision.',
    description: 'Permanent, natural-looking solutions for missing teeth. Restore the function and aesthetics of your smile with state-of-the-art implantology.',
    icon: 'cloud_download',
    benefits: ['Lifetime durability titanium posts', 'Preserves natural jawbone structure', 'Looks, feels & functions like real teeth', 'Computer-guided flapless placement'],
    features: ['Single & Multiple Implants', 'Full Arch Rehabilitation', 'Bone Grafting & Sinus Lift'],
    duration: '60 mins consultation'
  },
  {
    id: 'orthodontics',
    title: 'Orthodontics',
    shortDesc: 'Clear aligners and traditional braces for a perfectly aligned smile.',
    description: 'Achieve a perfectly aligned smile at any age. We offer modern, discreet orthodontic solutions tailored to your lifestyle.',
    icon: 'play_apps',
    benefits: ['Custom 3D transparent aligners', 'Virtually invisible during everyday wear', 'Accelerated tooth movement technology', 'Comfortable without metal wires'],
    features: ['Clear Invisible Aligners', 'Ceramic Tooth-Colored Braces', 'Retainers & Relapse Correction'],
    duration: '30 - 45 mins'
  },
  {
    id: 'endodontics',
    title: 'Endodontics',
    shortDesc: 'Single-sitting painless root canal treatments saving natural teeth.',
    description: 'Expert root canal therapy focused on saving your natural teeth while ensuring maximum comfort and pain relief.',
    icon: 'prescriptions',
    benefits: ['100% painless rotary technology', 'High-magnification apex locators', 'Same-day crown option available', 'Immediate infected nerve relief'],
    features: ['Microscopic Root Canal', 'Pulpotomy & Pulp Capping', 'Endodontic Retreatment'],
    duration: '45 - 60 mins'
  },
  {
    id: 'specialized',
    title: 'Specialized Care',
    shortDesc: 'Pediatric dentistry, oral surgery, and customized night guards.',
    description: 'Pediatric dentistry, gentle wisdom teeth removal, TMJ treatments, and customized night guards for bruxism and athletic protection.',
    icon: 'medical_services',
    benefits: ['Kid-friendly gentle care', 'Minimally traumatic tooth extractions', 'Custom fitted mouthguards', 'TMJ jaw pain relief therapies'],
    features: ['Pediatric Dental Care', 'Wisdom Tooth Removal', 'Night Guards for Clenching'],
    duration: '40 - 60 mins'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Rahul Sharma',
    initials: 'R',
    role: 'Raipur Resident',
    treatment: 'Root Canal & Ceramic Crown',
    rating: 5,
    review: 'Exceptional care! Dr. Agrawal is highly professional and made sure I was comfortable throughout my root canal procedure. The clinic is incredibly clean and modern.'
  },
  {
    id: '2',
    name: 'Priya Verma',
    initials: 'P',
    role: 'Verified Patient',
    treatment: 'Dental Implants',
    rating: 5,
    review: 'Got my dental implants done here. The technology they use is top-notch, and the whole process was explained to me clearly. Highly recommend Apollo Dental to everyone in Raipur.'
  },
  {
    id: '3',
    name: 'Amit Patel',
    initials: 'A',
    role: 'Business Owner',
    treatment: 'Cosmetic Smile Makeover',
    rating: 5,
    review: "I've always been anxious about visiting the dentist, but the team here made me feel so at ease. The cosmetic work completely transformed my smile!"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'Do you accept walk-in appointments?',
    answer: 'Yes, we welcome walk-ins for immediate consultations and emergency situations. However, to minimize your wait time and guarantee your preferred slot with Dr. Sushant Agrawal, we strongly encourage scheduling an appointment online or via phone.'
  },
  {
    question: 'Are the treatments painful?',
    answer: 'Not at all! We specialize in gentle, pain-free dentistry. We utilize modern computer-assisted local anesthesia, painless rotary instrumentation for root canals, and laser technology that minimizes discomfort, bleeding, and recovery time.'
  },
  {
    question: 'How often should I get a dental checkup?',
    answer: 'We recommend scheduling a routine comprehensive dental checkup and professional cleaning every 6 months. Regular visits allow us to detect plaque buildup, early enamel demineralization, and gum issues before they escalate into painful problems.'
  },
  {
    question: 'What safety and sterilization standards do you follow?',
    answer: 'We strictly adhere to international hospital-grade sterilization protocols. All instruments undergo ultrasonic cleaning, vacuum autoclave sterilization (Class-B), and are individually vacuum-sealed in sterile pouches opened right before your eyes.'
  },
  {
    question: 'Do you offer transparent pricing and payment plans?',
    answer: 'Yes. Before initiating any procedure, our team provides an itemized treatment estimate with zero hidden fees. We also offer flexible payment options and installment plans for extensive orthodontic, cosmetic, or implant treatments.'
  }
];

export const TIME_SLOTS = [
  '09:00 AM',
  '10:30 AM',
  '12:00 PM',
  '01:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:30 PM',
  '07:30 PM'
];
