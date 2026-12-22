import type { Locale } from './config.ts';

// Fixed interface copy from CONTENT.md. Editorial values belong in Sanity.
interface UiCopy {
  navigation: string;
  theme: { dark: string; light: string };
  greeting: (name: string) => string;
  nav: { home: string; about: string; projects: string; contact: string };
  currently: { heading: string; studying: string; learning: string; workingOn: string };
  aboutCta: string;
  contactCta: { heading: string; button: string };
  projects: {
    intro: string; view: string; back: string;
    role: string; period: string; status: string; technologies: string;
    ongoing: string; completed: string;
    about: string; contribution: string; outcome: string; gallery: string; links: string;
  };
  education: string;
  present: string;
  contact: { email: string; github: string; linkedin: string };
  footer: string;
  notFound: { heading: string; description: string; cta: string };
}

export const ui = {
  en: {
    navigation: 'Main navigation',
    theme: { dark: 'Switch to dark theme', light: 'Switch to light theme' },
    greeting: (name: string) => `Hi, I’m ${name}`,
    nav: { home: 'Home', about: 'About', projects: 'Projects', contact: 'Contact' },
    currently: { heading: 'Currently', studying: 'Studying', learning: 'Learning', workingOn: 'Working on' },
    aboutCta: 'About Me',
    contactCta: { heading: "Let's Connect", button: 'Contact Me' },
    projects: {
      intro: 'Projects I’ve worked on and what I contributed to them.', view: 'View project', back: 'Projects',
      role: 'Role', period: 'Date', status: 'Status', technologies: 'Technologies',
      ongoing: 'Ongoing', completed: 'Completed',
      about: 'About the project', contribution: 'My contribution', outcome: 'Outcome', gallery: 'Gallery', links: 'Links',
    },
    education: 'Education',
    present: 'Present',
    contact: { email: 'Email', github: 'GitHub', linkedin: 'LinkedIn' },
    footer: 'Built with Astro & Sanity',
    notFound: {
      heading: '404 — Page Not Found',
      description: "The page you're looking for doesn't exist or may have been moved.",
      cta: 'Back to Home',
    },
  },
  tr: {
    navigation: 'Ana menü',
    theme: { dark: 'Koyu temaya geç', light: 'Açık temaya geç' },
    greeting: (name: string) => `Merhaba, ben ${name}`,
    nav: { home: 'Ana Sayfa', about: 'Hakkımda', projects: 'Projeler', contact: 'İletişim' },
    currently: { heading: 'Şu anda', studying: 'Eğitim', learning: 'İlgi alanları', workingOn: 'Mevcut çalışmalar' },
    aboutCta: 'Hakkımda',
    contactCta: { heading: 'İletişime Geçelim', button: 'İletişime Geç' },
    projects: {
      intro: 'Üzerinde çalıştığım projeler ve bu projelerdeki katkılarım.', view: 'Projeyi incele', back: 'Projeler',
      role: 'Rol', period: 'Tarih', status: 'Durum', technologies: 'Teknolojiler',
      ongoing: 'Devam ediyor', completed: 'Tamamlandı',
      about: 'Proje hakkında', contribution: 'Benim katkım', outcome: 'Sonuç', gallery: 'Galeri', links: 'Bağlantılar',
    },
    education: 'Eğitim',
    present: 'Günümüz',
    contact: { email: 'E-posta', github: 'GitHub', linkedin: 'LinkedIn' },
    footer: 'Built with Astro & Sanity',
    notFound: {
      heading: '404 — Sayfa bulunamadı',
      description: 'Aradığınız sayfa mevcut değil veya taşınmış olabilir.',
      cta: 'Ana Sayfaya Dön',
    },
  },
} as const satisfies Record<Locale, UiCopy>;
