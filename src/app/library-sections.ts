export interface LibrarySection {
  slug: string;
  title: string;
}

export const SECTIONS: LibrarySection[] = [
  { slug: 'morning-adhkar', title: 'أذكار الصباح' },
  { slug: 'evening-adhkar', title: 'أذكار المساء' },
  { slug: 'beautiful-names', title: 'الأسماء الحسنى' },
  { slug: 'healing-verses', title: 'آيات الشفاء' },
  { slug: 'ruqyah-verses', title: 'آيات الرقية' },
  { slug: 'tranquility-verses', title: 'آيات السكينة' },
  { slug: 'protection-verses', title: 'آيات الوقاية والحفظ' },
  { slug: 'home-protection', title: 'آيات الحرز (المنزل)' },
  { slug: 'tasbihat', title: 'التسبيحات' },
  { slug: 'dua-anas-bin-malik', title: 'دعاء أنس بن مالك' },
  { slug: 'after-prayer-duas', title: 'أدعية بعد كل صلاة مكتوبة' },
  { slug: 'seeking-refuge', title: 'تمهيد أدعية الاستعاذة' },
  { slug: 'friday', title: 'يوم الجمعة' },
  { slug: 'saturday', title: 'يوم السبت' },
  { slug: 'sunday', title: 'يوم الأحد' },
  { slug: 'monday', title: 'يوم الاثنين' },
  { slug: 'tuesday', title: 'يوم الثلاثاء' },
  { slug: 'wednesday', title: 'يوم الأربعاء' },
];
