export type PracticeSlug =
  | 'upa-yoga'
  | 'angamardana'
  | 'surya-shakthi'
  | 'surya-kriya'
  | 'yogasanas'
  | 'bhuta-shudi';

export interface PracticeDefinition {
  slug: PracticeSlug;
  name: string;
  descriptor: string;
  intensity: 'Gentle' | 'Dynamic' | 'Intense';
  durationLabel: string;
  prerequisites: string[];
  summary: string;
  heroImage: {
    src: string;
    alt: string;
  };
}

export const BRAND_MANIFEST = {
  wordmark: '…and now Yoga.',
  tagline: 'Classical Hatha Yoga, transmitted in its pure form.',
  contactEmail: 'studio@andnowyoga.com',
  studioLocation: 'In-Person Studio & Retreats',
  logomarkSvg: {
    viewBox: '0 0 48 48',
    openCirclePath:
      'M 39.5 14.2 A 20 20 0 1 1 33.8 8.5',
    binduCx: 24,
    binduCy: 24,
    binduR: 5,
  },
  practices: [
    {
      slug: 'upa-yoga',
      name: 'Upa-yoga',
      descriptor: 'Joint, Muscle & Energy Activation',
      intensity: 'Gentle',
      durationLabel: '1 Session · 2.5 hrs',
      prerequisites: [
        'Open to ages 7 and above; no prior yoga experience required.',
        'Maintain a light stomach condition (1.5 hours after a meal).',
      ],
      summary:
        'A simple yet powerful system of ten practices that activates joints, muscles, and the energy system—bringing ease to the whole system.',
      heroImage: {
        src: '/images/practices/upa-yoga.avif',
        alt: 'Practitioner seated in stillness on a natural cotton mat in morning light',
      },
    },
    {
      slug: 'angamardana',
      name: 'Angamardana',
      descriptor: 'Complete Body Mastery Fitness',
      intensity: 'Intense',
      durationLabel: '4 Sessions · 10 hrs',
      prerequisites: [
        'Empty stomach condition: 4 hours after a full meal, 2.5 hours after a snack.',
        'Not recommended during pregnancy or within 6 months of major surgery.',
      ],
      summary:
        'A fitness system rooted in yoga that offers everyone the opportunity to invigorate the body and reach peak physical and mental health using only body weight.',
      heroImage: {
        src: '/images/practices/angamardana.avif',
        alt: 'Dynamic Classical Hatha posture on natural stone floor in daylight',
      },
    },
    {
      slug: 'surya-shakthi',
      name: 'Surya Shakthi',
      descriptor: 'Dynamic Solar Vitality Process',
      intensity: 'Dynamic',
      durationLabel: '2 Sessions · 4 hrs',
      prerequisites: [
        'Empty stomach condition: 4 hours after a full meal.',
        'Suitable for ages 14 and above.',
      ],
      summary:
        'An active form of the Sun Salutation designed to build physical strength, cardiovascular vitality, and tendon resilience.',
      heroImage: {
        src: '/images/practices/surya-shakthi.avif',
        alt: 'Warm golden daylight illuminating a minimalist yoga studio space',
      },
    },
    {
      slug: 'surya-kriya',
      name: 'Surya Kriya',
      descriptor: 'Potent Solar Meditative Practice',
      intensity: 'Dynamic',
      durationLabel: '3 Sessions · 6 hrs',
      prerequisites: [
        'Empty stomach condition: 4 hours after a full meal.',
        'Suitable for ages 14 and above; attendance at all 3 sessions is mandatory.',
      ],
      summary:
        'A potent yogic practice of tremendous antiquity designed as a holistic process for health, wellness, and complete inner wellbeing.',
      heroImage: {
        src: '/images/practices/surya-kriya.avif',
        alt: 'Quiet sunlit wooden floor with cotton yoga mat and copper vessel',
      },
    },
    {
      slug: 'yogasanas',
      name: 'Yogasanas',
      descriptor: 'Postural Alignment for Consciousness',
      intensity: 'Dynamic',
      durationLabel: '4 Sessions · 12 hrs',
      prerequisites: [
        'Empty stomach condition: 4 hours after a full meal.',
        'All 4 sessions must be attended in sequence.',
      ],
      summary:
        'Physical postures offered not as exercise, but as a subtle way of manipulating your energy in a particular direction to elevate consciousness.',
      heroImage: {
        src: '/images/practices/yogasanas.avif',
        alt: 'Classical Hatha Yogasanas practice in a serene earth-toned room',
      },
    },
    {
      slug: 'bhuta-shudi',
      name: 'Bhuta Shudi',
      descriptor: 'Elemental Cleansing Process',
      intensity: 'Gentle',
      durationLabel: '1 Session · 1.5 hrs',
      prerequisites: [
        'Empty stomach condition: 4 hours after a full meal.',
        'Includes the Bhuta Shudi copper kit for daily home practice.',
      ],
      summary:
        'The most fundamental yogic process—purifying the five elements (earth, water, fire, air, and space) within the human system.',
      heroImage: {
        src: '/images/practices/bhuta-shudi.avif',
        alt: 'Traditional copper vessel and organic natural elements on dark stone',
      },
    },
  ] satisfies PracticeDefinition[],
} as const;

export function getPracticeBySlug(slug: string): PracticeDefinition | undefined {
  return BRAND_MANIFEST.practices.find((p) => p.slug === slug);
}
