export type SupportedLocale = "en" | "mr";

export const SUPPORTED_LOCALES: readonly SupportedLocale[] = ["en", "mr"] as const;
export const DEFAULT_LOCALE: SupportedLocale = "en";

export interface LocalizedWeddingContent {
  /** Display name of the language shown in the language selector */
  languageLabel: string;
  /** Couple names in this language */
  displayNames: string;
  /** Human-readable timing when exactDate is null */
  dateText: string;
  /** City name in this language */
  city: string;
  /** Monogram aria description */
  monogramAlt: string;
  /** Copy for the coming-soon / save-the-date state */
  copy: {
    eyebrow: string;
    comingSoonTitle: string;
    headline: string;
    subheadline: string;
    notifyPrompt: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    notifySubmitLabel: string;
    notifySubmittingLabel: string;
    notifySuccessTitle: string;
    notifySuccessMessage: string;
    addAnotherGuestLabel: string;
    languageSwitcherLabel: string;
    themeSwitcherLabel: string;
    lightModeLabel: string;
    darkModeLabel: string;
    musicPlayLabel: string;
    musicMuteLabel: string;
    enterPrompt: string;
    enterWithoutSoundLabel: string;
  };
  /** Localized validation and API feedback messages */
  validation: {
    nameRequired: string;
    nameTooShort: string;
    nameTooLong: string;
    contactRequired: string;
    contactInvalid: string;
    invalidSubmission: string;
    genericError: string;
    networkError: string;
  };
}

export interface WeddingConfig {
  /** Individual partner names and default formatted display string */
  couple: {
    partner1: string;
    partner2: string;
    displayNames: string;
  };
  /** Couple blend name */
  blendName: string;
  /** Official wedding hashtag */
  hashtag: string;
  /** Monogram initials shown in the emblem placeholder and generated favicon */
  monogram: {
    firstInitial: string;
    secondInitial: string;
    label: string;
  };
  /** Human-readable timing shown before exact date is finalized */
  dateText: string;
  /**
   * Confirmed wedding date in ISO format (e.g. "2027-03-14") once finalized.
   * Keep as null until the exact date is confirmed.
   */
  exactDate: string | null;
  /**
   * Confirmed venue name once booked.
   * Keep as null until finalized.
   */
  venue: string | null;
  /** Wedding city */
  city: string;
  /** Feature flags — flip these as details are confirmed */
  flags: {
    showCountdown: boolean;
    showVenue: boolean;
    enableNotifyForm: boolean;
  };
  /** Default copy (mirrors `locales[DEFAULT_LOCALE].copy`) */
  copy: LocalizedWeddingContent["copy"];
  /** Language-specific content (English and Marathi only) */
  locales: Record<SupportedLocale, LocalizedWeddingContent>;
  /** Background music configuration */
  music: {
    enabled: boolean;
    /** Path in public/ (e.g. "/audio/wedding-theme.m4a" or ".mp3") */
    src: string;
    /** Target playback volume from 0 to 1 */
    volume: number;
  };
  /** SEO & canonical domain configuration */
  seo: {
    /**
     * TODO: Replace with your production domain (or set NEXT_PUBLIC_SITE_URL in Vercel).
     */
    siteUrl: string;
    title: string;
    description: string;
  };
}

const PARTNER_1 = "Shweta";
const PARTNER_2 = "Sanket";
const DISPLAY_NAMES = `${PARTNER_1} & ${PARTNER_2}`;
const BLEND_NAME = "Shanket";
const HASHTAG = `#${BLEND_NAME}`;
const DATE_TEXT = "2027";
const CITY = "Mumbai";
const DEFAULT_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://shanket-wedding.example.com";

const englishContent: LocalizedWeddingContent = {
  languageLabel: "English",
  displayNames: DISPLAY_NAMES,
  dateText: DATE_TEXT,
  city: CITY,
  monogramAlt: `${DISPLAY_NAMES} monogram (S & S)`,
  copy: {
    eyebrow: "Wedding Celebration",
    comingSoonTitle: "Coming Soon",
    headline: "Details coming soon.",
    subheadline:
      "Our wedding website is on its way with celebration details, schedule, and RSVP.",
    notifyPrompt: "Get notified when details go live",
    nameLabel: "Your name",
    namePlaceholder: "e.g. Aarav Mehta",
    contactLabel: "WhatsApp number or email",
    contactPlaceholder: "+91 98765 43210 or you@example.com",
    notifySubmitLabel: "Notify me",
    notifySubmittingLabel: "Saving...",
    notifySuccessTitle: "You're on the list",
    notifySuccessMessage:
      "We'll reach out as soon as the dates, schedule, and RSVP details are ready.",
    addAnotherGuestLabel: "Add another guest",
    languageSwitcherLabel: "Select language",
    themeSwitcherLabel: "Color theme",
    lightModeLabel: "Light",
    darkModeLabel: "Dark",
    musicPlayLabel: "Play music",
    musicMuteLabel: "Mute",
    enterPrompt: "Tap anywhere to begin",
    enterWithoutSoundLabel: "Continue without sound",
  },
  validation: {
    nameRequired: "Please enter your name.",
    nameTooShort: "Name must be at least 2 characters.",
    nameTooLong: "Name must be 100 characters or fewer.",
    contactRequired: "Please enter your WhatsApp number or email.",
    contactInvalid:
      "Enter a valid email address or WhatsApp number (7–15 digits).",
    invalidSubmission: "Invalid submission.",
    genericError: "Something went wrong. Please try again.",
    networkError:
      "Unable to connect right now. Please check your connection and try again.",
  },
};

const marathiContent: LocalizedWeddingContent = {
  languageLabel: "मराठी",
  displayNames: "श्वेता आणि संकेत",
  dateText: "२०२७",
  city: "मुंबई",
  monogramAlt: "श्वेता आणि संकेत मोनोग्राम (S & S)",
  copy: {
    eyebrow: "विवाह सोहळा",
    comingSoonTitle: "लवकरच येत आहे",
    headline: "अधिक तपशील लवकरच.",
    subheadline:
      "विवाह सोहळ्याचे वेळापत्रक, ठिकाण आणि आरएसव्हीपी (RSVP) तपशील लवकरच येथे उपलब्ध होतील.",
    notifyPrompt: "तपशील जाहीर होताच सूचना मिळवा",
    nameLabel: "तुमचे नाव",
    namePlaceholder: "उदा. आरव मेहता",
    contactLabel: "व्हॉट्सअ‍ॅप नंबर किंवा ईमेल",
    contactPlaceholder: "+91 98765 43210 किंवा you@example.com",
    notifySubmitLabel: "मला कळवा",
    notifySubmittingLabel: "जतन करत आहे...",
    notifySuccessTitle: "तुमची नोंद झाली आहे",
    notifySuccessMessage:
      "तारखा, वेळापत्रक आणि आरएसव्हीपी (RSVP) तपशील तयार होताच आम्ही तुम्हाला कळवू.",
    addAnotherGuestLabel: "दुसऱ्या पाहुण्यांची नोंद करा",
    languageSwitcherLabel: "भाषा निवडा",
    themeSwitcherLabel: "रंग थीम",
    lightModeLabel: "लाइट",
    darkModeLabel: "डार्क",
    musicPlayLabel: "संगीत",
    musicMuteLabel: "म्यूट",
    enterPrompt: "सुरू करण्यासाठी टॅप करा",
    enterWithoutSoundLabel: "संगीताशिवाय पुढे जा",
  },
  validation: {
    nameRequired: "कृपया तुमचे नाव लिहा.",
    nameTooShort: "नाव किमान २ अक्षरांचे असावे.",
    nameTooLong: "नाव १०० अक्षरांपेक्षा कमी असावे.",
    contactRequired: "कृपया तुमचा व्हॉट्सअ‍ॅप नंबर किंवा ईमेल लिहा.",
    contactInvalid:
      "कृपया वैध ईमेल पत्ता किंवा व्हॉट्सअ‍ॅप नंबर (७–१५ अंक) लिहा.",
    invalidSubmission: "अवैध माहिती.",
    genericError: "काहीतरी चूक झाली. कृपया पुन्हा प्रयत्न करा.",
    networkError:
      "संपर्क साधता आला नाही. कृपया तुमचे इंटरनेट तपासून पुन्हा प्रयत्न करा.",
  },
};

export const weddingConfig: WeddingConfig = {
  couple: {
    partner1: PARTNER_1,
    partner2: PARTNER_2,
    displayNames: DISPLAY_NAMES,
  },
  blendName: BLEND_NAME,
  hashtag: HASHTAG,
  monogram: {
    firstInitial: PARTNER_1.charAt(0).toUpperCase(),
    secondInitial: PARTNER_2.charAt(0).toUpperCase(),
    label: `${PARTNER_1.charAt(0).toUpperCase()} & ${PARTNER_2.charAt(0).toUpperCase()}`,
  },
  dateText: DATE_TEXT,
  exactDate: null,
  venue: null,
  city: CITY,
  flags: {
    showCountdown: false,
    showVenue: false,
    enableNotifyForm: true,
  },
  copy: englishContent.copy,
  locales: {
    en: englishContent,
    mr: marathiContent,
  },
  music: {
    enabled: true,
    src: "/audio/wedding-theme.mp3",
    volume: 0.45,
  },
  seo: {
    siteUrl: DEFAULT_SITE_URL,
    title: `${DISPLAY_NAMES} | ${englishContent.copy.comingSoonTitle}`,
    description: `${DISPLAY_NAMES} — wedding website coming soon. ${CITY}, ${DATE_TEXT}. ${HASHTAG}`,
  },
};

export function isSupportedLocale(value: unknown): value is SupportedLocale {
  return value === "en" || value === "mr";
}

export function getLocalizedContent(
  locale: SupportedLocale = DEFAULT_LOCALE,
  config: WeddingConfig = weddingConfig
): LocalizedWeddingContent {
  return config.locales[locale] ?? config.locales[DEFAULT_LOCALE];
}

/**
 * Formats `weddingConfig.exactDate` for display once set, otherwise falls back
 * to the localized `dateText`.
 */
export function getDisplayDate(
  locale: SupportedLocale = DEFAULT_LOCALE,
  config: WeddingConfig = weddingConfig
): string {
  const localized = getLocalizedContent(locale, config);

  if (!config.exactDate) {
    return localized.dateText;
  }

  const parsed = new Date(`${config.exactDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return localized.dateText;
  }

  return new Intl.DateTimeFormat(locale === "mr" ? "mr-IN" : "en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
}
