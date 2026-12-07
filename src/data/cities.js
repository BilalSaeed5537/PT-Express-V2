/**
 * Saudi cities used by the instant-quote box (city search) and the delivery-network marquee.
 * `popular` cities are shown first when a city box opens.
 */
export const CITIES = [
  { id: 'ruh', en: 'Riyadh', ar: 'الرياض', regionEn: 'Riyadh', regionAr: 'منطقة الرياض', popular: true, hub: true },
  { id: 'jed', en: 'Jeddah', ar: 'جدة', regionEn: 'Makkah', regionAr: 'منطقة مكة المكرمة', popular: true, hub: true },
  { id: 'dmm', en: 'Dammam', ar: 'الدمام', regionEn: 'Eastern Province', regionAr: 'المنطقة الشرقية', popular: true, hub: true },
  { id: 'med', en: 'Madinah', ar: 'المدينة المنورة', regionEn: 'Madinah', regionAr: 'منطقة المدينة المنورة', popular: true, hub: true },
  { id: 'mkk', en: 'Makkah', ar: 'مكة المكرمة', regionEn: 'Makkah', regionAr: 'منطقة مكة المكرمة', popular: true },
  { id: 'khb', en: 'Khobar', ar: 'الخبر', regionEn: 'Eastern Province', regionAr: 'المنطقة الشرقية', popular: true },
  { id: 'tif', en: 'Taif', ar: 'الطائف', regionEn: 'Makkah', regionAr: 'منطقة مكة المكرمة' },
  { id: 'tuu', en: 'Tabuk', ar: 'تبوك', regionEn: 'Tabuk', regionAr: 'منطقة تبوك', popular: true },
  { id: 'ahb', en: 'Abha', ar: 'أبها', regionEn: 'Asir', regionAr: 'منطقة عسير', popular: true },
  { id: 'kms', en: 'Khamis Mushait', ar: 'خميس مشيط', regionEn: 'Asir', regionAr: 'منطقة عسير' },
  { id: 'bry', en: 'Buraidah', ar: 'بريدة', regionEn: 'Qassim', regionAr: 'منطقة القصيم' },
  { id: 'una', en: 'Unaizah', ar: 'عنيزة', regionEn: 'Qassim', regionAr: 'منطقة القصيم' },
  { id: 'hal', en: 'Hail', ar: 'حائل', regionEn: 'Hail', regionAr: 'منطقة حائل' },
  { id: 'jzn', en: 'Jazan', ar: 'جازان', regionEn: 'Jazan', regionAr: 'منطقة جازان' },
  { id: 'njr', en: 'Najran', ar: 'نجران', regionEn: 'Najran', regionAr: 'منطقة نجران' },
  { id: 'hof', en: 'Al Ahsa', ar: 'الأحساء', regionEn: 'Eastern Province', regionAr: 'المنطقة الشرقية' },
  { id: 'jub', en: 'Jubail', ar: 'الجبيل', regionEn: 'Eastern Province', regionAr: 'المنطقة الشرقية' },
  { id: 'dhr', en: 'Dhahran', ar: 'الظهران', regionEn: 'Eastern Province', regionAr: 'المنطقة الشرقية' },
  { id: 'qat', en: 'Qatif', ar: 'القطيف', regionEn: 'Eastern Province', regionAr: 'المنطقة الشرقية' },
  { id: 'ynb', en: 'Yanbu', ar: 'ينبع', regionEn: 'Madinah', regionAr: 'منطقة المدينة المنورة' },
  { id: 'abt', en: 'Al Baha', ar: 'الباحة', regionEn: 'Al Baha', regionAr: 'منطقة الباحة' },
  { id: 'arr', en: 'Arar', ar: 'عرعر', regionEn: 'Northern Borders', regionAr: 'منطقة الحدود الشمالية' },
  { id: 'skk', en: 'Sakaka', ar: 'سكاكا', regionEn: 'Al Jouf', regionAr: 'منطقة الجوف' },
  { id: 'khr', en: 'Al Kharj', ar: 'الخرج', regionEn: 'Riyadh', regionAr: 'منطقة الرياض' },
  { id: 'hfb', en: 'Hafar Al-Batin', ar: 'حفر الباطن', regionEn: 'Eastern Province', regionAr: 'المنطقة الشرقية' },
];

export const cityName = (c, lang) => (lang === 'ar' ? c.ar : c.en);
export const cityRegion = (c, lang) => (lang === 'ar' ? c.regionAr : c.regionEn);
export const cityLabel = (c, lang) => `${cityName(c, lang)} - ${cityRegion(c, lang)}`;
