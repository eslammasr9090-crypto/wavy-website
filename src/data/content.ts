export type Language = 'ar' | 'en';

export const LINKS = {
  whatsapp: 'https://wa.me/966542825472',
  facebook: 'https://www.facebook.com/Wavyagency10',
  tiktok: 'https://www.tiktok.com/@wavy.agency',
  instagram: 'https://www.instagram.com/wavyagency10',
} as const;

export const SERVICES: Record<Language, string[]> = {
  ar: [
    'كروت شخصية',
    'هويات بصرية',
    'بروفايلات شركات',
    'لافتات',
    'استيكرات',
    'علب وتغليف',
    'أكياس',
    'رول اب وبنرات',
    'طباعة ديجيتال وDTF وسبليميشن',
    'أكواب وهدايا دعائية',
    'دفاتر وفواتير وسندات',
    'أعلام وفيسات وتيشرتات',
  ],
  en: [
    'Business Cards',
    'Brand Identities',
    'Company Profiles',
    'Signage',
    'Stickers',
    'Boxes & Packaging',
    'Bags',
    'Roll-ups & Banners',
    'Digital, DTF & Sublimation Printing',
    'Mugs & Promo Gifts',
    'Notebooks, Invoices & Vouchers',
    'Flags, Vests & T-Shirts',
  ],
};

export const UI_COPY: Record<
  Language,
  {
    langToggle: string;
    langToggleLabel: string;
    heroTagline: string;
    whatsappCta: string;
    whatsappShort: string;
    socialLabel: string;
    facebookName: string;
    tiktokName: string;
    instagramName: string;
    footerBrand: string;
    footerTagline: string;
    copyright: string;
  }
> = {
  ar: {
    langToggle: 'EN',
    langToggleLabel: 'التبديل إلى اللغة الإنجليزية',
    heroTagline: 'للطباعة والتسويق',
    whatsappCta: 'اطلب من واتساب',
    whatsappShort: 'واتساب',
    socialLabel: 'تابع أعمالنا على منصات التواصل الاجتماعي',
    facebookName: 'فيسبوك',
    tiktokName: 'تيك توك',
    instagramName: 'إنستجرام',
    footerBrand: 'Wavy',
    footerTagline: 'Printing and Marketing · للطباعة والتسويق',
    copyright: 'جميع الحقوق محفوظة',
  },
  en: {
    langToggle: 'عربي',
    langToggleLabel: 'Switch to Arabic',
    heroTagline: 'Printing and Marketing',
    whatsappCta: 'Order on WhatsApp',
    whatsappShort: 'WhatsApp',
    socialLabel: 'Follow our work on social media',
    facebookName: 'Facebook',
    tiktokName: 'TikTok',
    instagramName: 'Instagram',
    footerBrand: 'Wavy',
    footerTagline: 'Printing and Marketing',
    copyright: 'All rights reserved',
  },
};
