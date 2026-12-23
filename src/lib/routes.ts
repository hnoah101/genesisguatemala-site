export const langs = ['en', 'es'] as const;
export type Lang = (typeof langs)[number];

/** Every page, with its path in each language. hreflang and the language switch read this. */
export const routes = {
  home: { en: '', es: '' },
  about: { en: 'about', es: 'nosotros' },
  transparency: { en: 'about/transparency', es: 'nosotros/transparencia' },
  programs: { en: 'programs', es: 'programas' },
  education: { en: 'programs/education', es: 'programas/educacion' },
  nutrition: { en: 'programs/nutrition', es: 'programas/nutricion' },
  health: { en: 'programs/health', es: 'programas/salud' },
  vocational: { en: 'programs/vocational-training', es: 'programas/formacion-vocacional' },
  sponsor: { en: 'sponsor', es: 'apadrinar' },
  donate: { en: 'donate', es: 'donar' },
  thanks: { en: 'donate/thank-you', es: 'donar/gracias' },
  volunteer: { en: 'volunteer', es: 'voluntariado' },
  contact: { en: 'contact', es: 'contacto' },
  privacy: { en: 'privacy', es: 'privacidad' },
} as const satisfies Record<string, Record<Lang, string>>;

export type PageKey = keyof typeof routes;

export const href = (key: PageKey, lang: Lang) => {
  const path = routes[key][lang];
  return path ? `/${lang}/${path}/` : `/${lang}/`;
};

export const programKeys = ['education', 'nutrition', 'health', 'vocational'] as const;
export type ProgramKey = (typeof programKeys)[number];
