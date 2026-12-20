export const CLUB_IMAGES = {
  hero: '/src/assets/images/hero_gym_riyadh_1797751691657.jpg',
  hiit: '/src/assets/images/class_hiit_blast_1797751691334.jpg',
  yoga: '/src/assets/images/class_vinyasa_yoga_1797751693176.jpg',
  spin: '/src/assets/images/class_spin_burn_1797751693950.jpg',
  strength: '/src/assets/images/class_strength_sculpt_1797751692997.jpg',
  pool: '/src/assets/images/facility_wellness_pool_1797751693079.jpg',
} as const;

export const CLUB_CONTACT = {
  name: 'FitLife Health & Wellness Club',
  shortName: 'FitLife',
  address: 'King Fahd Road, Al Olaya District, Riyadh, Saudi Arabia',
  phone: '+966-55-765-4321',
  phoneHref: 'tel:+966557654321',
  whatsappHref: 'https://wa.me/966557654321',
  email: 'info@fitlifeclub.example',
  emailHref: 'mailto:info@fitlifeclub.example',
  hours: [
    { days: 'Saturday – Thursday', time: '5:30 AM – 11:30 PM' },
    { days: 'Friday', time: '1:00 PM – 11:00 PM' },
    { days: 'Women’s Wing', time: '6:00 AM – 10:30 PM (Daily)' },
  ],
  coordinates: '24.6905° N, 46.6850° E',
};

export const CLUB_STATS = [
  { value: '500+', label: 'Active Members', detail: 'Across Riyadh’s Al Olaya community' },
  { value: '20+', label: 'Classes Weekly', detail: 'Saturday through Friday timetable' },
  { value: '10', label: 'Expert Trainers', detail: 'Certified strength, swim & yoga coaches' },
  { value: '24/7', label: 'Online Support', detail: 'Instant booking via our AI assistant' },
];

export interface FitnessClass {
  id: string;
  name: string;
  duration: string;
  level: string;
  priceSar: number;
  instructor: string;
  studio: string;
  description: string;
  image: string;
  imageAlt: string;
  caloriesEstimate: string;
}

export const FEATURED_CLASSES: FitnessClass[] = [
  {
    id: 'hiit-blast',
    name: 'HIIT Blast',
    duration: '45 min',
    level: 'Intermediate',
    priceSar: 45,
    instructor: 'Tariq Al-Mansoor',
    studio: 'Turf Arena',
    description:
      'High-output conditioning intervals combining sled drives, kettlebells, and short sprints to build stamina fast.',
    image: CLUB_IMAGES.hiit,
    imageAlt: 'Athletes training with a weighted sled and kettlebells inside the FitLife HIIT turf studio',
    caloriesEstimate: '500–650 kcal',
  },
  {
    id: 'vinyasa-flow-yoga',
    name: 'Vinyasa Flow Yoga',
    duration: '60 min',
    level: 'All Levels',
    priceSar: 40,
    instructor: 'Lina Haddad',
    studio: 'Sunlit Studio',
    description:
      'Breath-led sequences that improve joint mobility, core stability, and steady focus in a quiet, daylight-filled room.',
    image: CLUB_IMAGES.yoga,
    imageAlt: 'Sunlit FitLife yoga studio with oak flooring, neatly laid charcoal mats, and indoor olive trees',
    caloriesEstimate: '240–340 kcal',
  },
  {
    id: 'spin-and-burn',
    name: 'Spin & Burn',
    duration: '45 min',
    level: 'All Levels',
    priceSar: 50,
    instructor: 'Faisal Al-Qahtani',
    studio: 'Cycle Studio',
    description:
      'Cadence-driven indoor cycling with resistance climbs and sprint tracks on tiered, precision-calibrated bikes.',
    image: CLUB_IMAGES.spin,
    imageAlt: 'Tiered FitLife indoor cycling studio with matte black stationary bikes and emerald-lit acoustic walls',
    caloriesEstimate: '480–620 kcal',
  },
  {
    id: 'strength-and-sculpt',
    name: 'Strength & Sculpt',
    duration: '50 min',
    level: 'Beginner – Int.',
    priceSar: 45,
    instructor: 'Omar Al-Harbi',
    studio: 'Strength Floor',
    description:
      'Structured barbell and dumbbell progressions focused on clean lifting technique, lean muscle, and posture.',
    image: CLUB_IMAGES.strength,
    imageAlt: 'FitLife strength training floor with neatly racked dumbbells and Olympic barbells against dark navy walls',
    caloriesEstimate: '360–460 kcal',
  },
  {
    id: 'aqua-fitness',
    name: 'Aqua Fitness',
    duration: '45 min',
    level: 'All Levels',
    priceSar: 38,
    instructor: 'Noura Al-Otaibi',
    studio: 'Heated Lap Pool',
    description:
      'Joint-friendly full-body resistance and aerobic training held in our temperature-controlled indoor lap pool.',
    image: CLUB_IMAGES.pool,
    imageAlt: 'Indoor heated emerald-lit lap pool with cedar sauna rooms at FitLife Health and Wellness Club',
    caloriesEstimate: '320–420 kcal',
  },
];

export type DayOfWeek =
  | 'Saturday'
  | 'Sunday'
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday';

export const DAYS_OF_WEEK: DayOfWeek[] = [
  'Saturday',
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
];

export interface ScheduleSession {
  id: string;
  day: DayOfWeek;
  time: string;
  className: string;
  instructor: string;
  duration: string;
  level: string;
  wing: 'Main Club' | "Women's Wing" | 'Heated Pool';
  spots: number;
}

export const WEEKLY_SCHEDULE: ScheduleSession[] = [
  // Saturday
  { id: 'sat-1', day: 'Saturday', time: '08:00 AM', className: 'Vinyasa Flow Yoga', instructor: 'Lina Haddad', duration: '60 min', level: 'All Levels', wing: "Women's Wing", spots: 6 },
  { id: 'sat-2', day: 'Saturday', time: '10:00 AM', className: 'HIIT Blast', instructor: 'Tariq Al-Mansoor', duration: '45 min', level: 'Intermediate', wing: 'Main Club', spots: 4 },
  { id: 'sat-3', day: 'Saturday', time: '05:00 PM', className: 'Spin & Burn', instructor: 'Faisal Al-Qahtani', duration: '45 min', level: 'All Levels', wing: 'Main Club', spots: 8 },
  { id: 'sat-4', day: 'Saturday', time: '07:00 PM', className: 'Aqua Fitness', instructor: 'Noura Al-Otaibi', duration: '45 min', level: 'All Levels', wing: 'Heated Pool', spots: 5 },
  // Sunday
  { id: 'sun-1', day: 'Sunday', time: '06:30 AM', className: 'Strength & Sculpt', instructor: 'Omar Al-Harbi', duration: '50 min', level: 'Beginner – Int.', wing: 'Main Club', spots: 7 },
  { id: 'sun-2', day: 'Sunday', time: '09:30 AM', className: 'Aqua Fitness', instructor: 'Noura Al-Otaibi', duration: '45 min', level: 'All Levels', wing: 'Heated Pool', spots: 9 },
  { id: 'sun-3', day: 'Sunday', time: '06:00 PM', className: 'HIIT Blast', instructor: 'Tariq Al-Mansoor', duration: '45 min', level: 'Intermediate', wing: 'Main Club', spots: 3 },
  { id: 'sun-4', day: 'Sunday', time: '08:00 PM', className: 'Vinyasa Flow Yoga', instructor: 'Lina Haddad', duration: '60 min', level: 'All Levels', wing: 'Main Club', spots: 10 },
  // Monday
  { id: 'mon-1', day: 'Monday', time: '06:30 AM', className: 'Spin & Burn', instructor: 'Faisal Al-Qahtani', duration: '45 min', level: 'All Levels', wing: 'Main Club', spots: 6 },
  { id: 'mon-2', day: 'Monday', time: '05:30 PM', className: 'Vinyasa Flow Yoga', instructor: 'Lina Haddad', duration: '60 min', level: 'All Levels', wing: "Women's Wing", spots: 5 },
  { id: 'mon-3', day: 'Monday', time: '07:00 PM', className: 'Strength & Sculpt', instructor: 'Omar Al-Harbi', duration: '50 min', level: 'Beginner – Int.', wing: 'Main Club', spots: 4 },
  // Tuesday
  { id: 'tue-1', day: 'Tuesday', time: '07:00 AM', className: 'HIIT Blast', instructor: 'Tariq Al-Mansoor', duration: '45 min', level: 'Intermediate', wing: 'Main Club', spots: 6 },
  { id: 'tue-2', day: 'Tuesday', time: '10:00 AM', className: 'Strength & Sculpt', instructor: 'Reem Al-Dosari', duration: '50 min', level: 'Beginner – Int.', wing: "Women's Wing", spots: 7 },
  { id: 'tue-3', day: 'Tuesday', time: '06:00 PM', className: 'Aqua Fitness', instructor: 'Noura Al-Otaibi', duration: '45 min', level: 'All Levels', wing: 'Heated Pool', spots: 4 },
  { id: 'tue-4', day: 'Tuesday', time: '07:30 PM', className: 'Spin & Burn', instructor: 'Faisal Al-Qahtani', duration: '45 min', level: 'All Levels', wing: 'Main Club', spots: 5 },
  // Wednesday
  { id: 'wed-1', day: 'Wednesday', time: '06:30 AM', className: 'Vinyasa Flow Yoga', instructor: 'Lina Haddad', duration: '60 min', level: 'All Levels', wing: 'Main Club', spots: 8 },
  { id: 'wed-2', day: 'Wednesday', time: '05:30 PM', className: 'HIIT Blast', instructor: 'Reem Al-Dosari', duration: '45 min', level: 'Intermediate', wing: "Women's Wing", spots: 4 },
  { id: 'wed-3', day: 'Wednesday', time: '07:00 PM', className: 'Strength & Sculpt', instructor: 'Omar Al-Harbi', duration: '50 min', level: 'Beginner – Int.', wing: 'Main Club', spots: 6 },
  // Thursday
  { id: 'thu-1', day: 'Thursday', time: '07:00 AM', className: 'Spin & Burn', instructor: 'Faisal Al-Qahtani', duration: '45 min', level: 'All Levels', wing: 'Main Club', spots: 7 },
  { id: 'thu-2', day: 'Thursday', time: '05:00 PM', className: 'Aqua Fitness', instructor: 'Noura Al-Otaibi', duration: '45 min', level: 'All Levels', wing: 'Heated Pool', spots: 6 },
  { id: 'thu-3', day: 'Thursday', time: '06:30 PM', className: 'HIIT Blast', instructor: 'Tariq Al-Mansoor', duration: '45 min', level: 'Intermediate', wing: 'Main Club', spots: 5 },
  // Friday
  { id: 'fri-1', day: 'Friday', time: '02:30 PM', className: 'Strength & Sculpt', instructor: 'Omar Al-Harbi', duration: '50 min', level: 'Beginner – Int.', wing: 'Main Club', spots: 9 },
  { id: 'fri-2', day: 'Friday', time: '04:30 PM', className: 'Vinyasa Flow Yoga', instructor: 'Lina Haddad', duration: '60 min', level: 'All Levels', wing: "Women's Wing", spots: 7 },
  { id: 'fri-3', day: 'Friday', time: '06:30 PM', className: 'Spin & Burn', instructor: 'Faisal Al-Qahtani', duration: '45 min', level: 'All Levels', wing: 'Main Club', spots: 10 },
];

export interface MembershipPlan {
  id: string;
  name: string;
  priceSar: number;
  billingCycle: string;
  effectiveMonthly?: string;
  summary: string;
  featured?: boolean;
  label?: string;
  features: string[];
}

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'day-pass',
    name: 'Day Pass',
    priceSar: 60,
    billingCycle: 'per day',
    summary: 'Full single-day access to test the floor, pool, and recovery suite.',
    features: [
      'Gym floor & cardio zone access',
      'Heated pool, sauna & steam room',
      'Complimentary locker & towel service',
      'Free underground parking',
    ],
  },
  {
    id: 'monthly',
    name: 'Monthly',
    priceSar: 420,
    billingCycle: 'per month',
    summary: 'Flexible month-to-month access with no long-term commitment.',
    features: [
      'Unlimited club & women’s wing access',
      'All thermal recovery facilities',
      '2 group classes per week included',
      'Initial body composition scan',
      'Free underground parking',
    ],
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    priceSar: 1100,
    billingCycle: 'for 3 months',
    effectiveMonthly: 'SAR 367 / mo',
    summary: 'Built for a focused 12-week training block with steady coaching support.',
    features: [
      'Unlimited gym & thermal recovery',
      'Unlimited weekly group classes',
      '1 personal training onboarding session',
      'Monthly body composition check-in',
      '7-day membership freeze option',
    ],
  },
  {
    id: 'half-yearly',
    name: 'Half-Yearly',
    priceSar: 2000,
    billingCycle: 'for 6 months',
    effectiveMonthly: 'SAR 333 / mo',
    summary: 'Consistent routine pricing with guest passes and cold plunge recovery.',
    features: [
      'Unlimited gym, pool & classes',
      'Sauna, steam room & cold plunge',
      '2 personal training sessions included',
      '3 guest day passes',
      '14-day membership freeze option',
    ],
  },
  {
    id: 'annual',
    name: 'Annual',
    priceSar: 3400,
    billingCycle: 'per year',
    effectiveMonthly: 'SAR 283 / mo',
    featured: true,
    label: 'Most Popular',
    summary: 'Our best-value full-year membership for dedicated year-round training.',
    features: [
      'Unlimited gym, pool & all classes',
      'Full thermal suite & cold plunge',
      '4 personal training sessions included',
      'Quarterly body scans & goal review',
      '6 guest day passes & 30-day freeze',
    ],
  },
  {
    id: 'premium-annual',
    name: 'Premium Annual',
    priceSar: 5200,
    billingCycle: 'per year',
    effectiveMonthly: 'SAR 433 / mo',
    label: 'All-Inclusive',
    summary: 'Complete performance tier with private locker, coaching, and nutrition.',
    features: [
      'Everything in Annual membership',
      '12 personal training sessions / year',
      'Dedicated private locker & laundry',
      '15% off FitLife Fuel Bar healthy meals',
      'Priority class booking & 12 guest passes',
    ],
  },
];

export interface PersonalTrainingPackage {
  id: string;
  name: string;
  sessions: number;
  priceSar: number;
  perSessionSar: number;
  validity: string;
  description: string;
  includes: string[];
}

export const PT_PACKAGES: PersonalTrainingPackage[] = [
  {
    id: 'pt-starter',
    name: 'Foundation Pack',
    sessions: 5,
    priceSar: 950,
    perSessionSar: 190,
    validity: 'Valid 6 weeks',
    description: 'Ideal for sharpening lifting form, building a weekly split, or returning after a break.',
    includes: ['5 × 60-min 1-on-1 sessions', 'Movement & posture screen', 'Written 4-week workout plan'],
  },
  {
    id: 'pt-progress',
    name: 'Progress Pack',
    sessions: 12,
    priceSar: 2040,
    perSessionSar: 170,
    validity: 'Valid 3 months',
    description: 'Three months of structured progression for body recomposition, strength, or race prep.',
    includes: ['12 × 60-min 1-on-1 sessions', 'Bi-weekly body composition scans', 'Calorie & protein targets'],
  },
  {
    id: 'pt-performance',
    name: 'Performance Pack',
    sessions: 24,
    priceSar: 3600,
    perSessionSar: 150,
    validity: 'Valid 6 months',
    description: 'Long-term coached programming with recovery tracking and direct trainer check-ins.',
    includes: ['24 × 60-min 1-on-1 sessions', 'Custom periodized training & mobility', 'Priority scheduling & WhatsApp check-ins'],
  },
];

export interface MealItem {
  id: string;
  name: string;
  category: 'High Protein' | 'Balanced Bowl' | 'Light & Fresh' | 'Recovery Shake';
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  priceSar: number;
  description: string;
}

export const HEALTHY_MEALS: MealItem[] = [
  {
    id: 'grilled-chicken-zaatar',
    name: 'Za’atar Grilled Chicken & Quinoa',
    category: 'High Protein',
    calories: 520,
    protein: 48,
    carbs: 44,
    fats: 15,
    priceSar: 38,
    description: 'Herb-marinated chicken breast over warm tri-color quinoa, roasted zucchini, and lemon-tahini drizzle.',
  },
  {
    id: 'seared-salmon-bowl',
    name: 'Citrus Seared Salmon Bowl',
    category: 'Balanced Bowl',
    calories: 590,
    protein: 42,
    carbs: 46,
    fats: 24,
    priceSar: 48,
    description: 'Atlantic salmon fillet with jasmine brown rice, edamame, avocado slices, and pickled cucumber.',
  },
  {
    id: 'spiced-beef-wrap',
    name: 'Lean Beef & Hummus Whole-Wheat Wrap',
    category: 'High Protein',
    calories: 485,
    protein: 41,
    carbs: 42,
    fats: 16,
    priceSar: 36,
    description: 'Sliced lean sirloin, roasted red pepper hummus, crisp arugula, and sumac onions.',
  },
  {
    id: 'halloumi-chickpea-salad',
    name: 'Grilled Halloumi & Chickpea Salad',
    category: 'Light & Fresh',
    calories: 410,
    protein: 24,
    carbs: 34,
    fats: 19,
    priceSar: 34,
    description: 'Lightly charred low-fat halloumi, spiced chickpeas, pomegranate, baby spinach, and olive oil vinaigrette.',
  },
  {
    id: 'turkey-sweet-potato',
    name: 'Herb Turkey & Roasted Sweet Potato',
    category: 'High Protein',
    calories: 470,
    protein: 45,
    carbs: 48,
    fats: 9,
    priceSar: 39,
    description: 'Oven-roasted turkey breast, cinnamon-paprika sweet potato cubes, and steamed broccolini.',
  },
  {
    id: 'date-whey-shake',
    name: 'Ajwa Date & Vanilla Whey Shake',
    category: 'Recovery Shake',
    calories: 310,
    protein: 32,
    carbs: 34,
    fats: 5,
    priceSar: 26,
    description: 'Whey isolate blended with pitted Ajwa dates, oat milk, espresso shot option, and ice.',
  },
];

export const FACILITIES = [
  {
    id: 'heated-pool',
    title: 'Heated Lap Pool',
    description: '25-meter indoor temperature-controlled lanes kept at 28°C year-round for lap swim and aqua classes.',
    icon: 'Waves',
  },
  {
    id: 'sauna',
    title: 'Cedar Dry Sauna',
    description: 'Quiet Finnish-style cedarwood sauna designed for post-training circulation and evening relaxation.',
    icon: 'Flame',
  },
  {
    id: 'steam-room',
    title: 'Eucalyptus Steam Room',
    description: 'Aromatic tiled steam cabin that eases muscle tightness and clears airways after cardio sessions.',
    icon: 'Wind',
  },
  {
    id: 'cold-plunge',
    title: 'Cold Plunge Basin',
    description: 'Chilled 10°C recovery plunge paired directly with the thermal suite for contrast therapy.',
    icon: 'Snowflake',
  },
  {
    id: 'womens-wing',
    title: 'Dedicated Women’s Wing',
    description: 'Private, fully equipped training floor, yoga studio, and female coaching team with a separate entrance.',
    icon: 'ShieldCheck',
  },
  {
    id: 'free-parking',
    title: 'Free Shaded Parking',
    description: 'Complimentary underground parking with direct elevator access right off King Fahd Road.',
    icon: 'Car',
  },
] as const;

export const TESTIMONIALS = [
  {
    id: 't1',
    quote:
      'I used to skip evening workouts because of traffic and wait times for racks. At FitLife I park underground in two minutes, finish Strength & Sculpt, and still make it home by 8 PM. Down 7 kg in four months.',
    name: 'Khalid Al-Subaie',
    role: 'Financial Analyst · Al Olaya',
    tenure: 'Annual member since 2025',
  },
  {
    id: 't2',
    quote:
      'The dedicated women’s wing has real free weights and natural light — not an afterthought. Booking Vinyasa Flow or checking calorie numbers through the AI assistant takes seconds between meetings.',
    name: 'Sara Al-Ghamdi',
    role: 'Product Manager · King Abdullah Financial District',
    tenure: 'Quarterly member',
  },
  {
    id: 't3',
    quote:
      'Pairing the cold plunge and sauna after Saturday HIIT completely changed how my knees feel during the workweek. The coaches actually watch your form and adjust loads.',
    name: 'Rami Khoury',
    role: 'Civil Engineer · Riyadh',
    tenure: 'Premium Annual member',
  },
];

export interface McpService {
  id: string;
  name: string;
  provider: string;
  description: string;
  icon: 'Database' | 'Sheet' | 'Mail' | 'Calendar' | 'Calculator' | 'Search' | 'HeartPulse';
  mcpTools: string[];
}

export const MCP_SERVICES: McpService[] = [
  {
    id: 'knowledge-base',
    name: 'Knowledge Base',
    provider: 'Vector Store',
    description: 'Answers questions about our club, classes, prices and policies.',
    icon: 'Database',
    mcpTools: ['Simple_Vector_Store1'],
  },
  {
    id: 'customer-registry',
    name: 'Customer Registry',
    provider: 'Google Sheets',
    description: 'Securely saves member details.',
    icon: 'Sheet',
    mcpTools: ['Append_row_in_sheet_in_Google_Sheets', 'update_member_row'],
  },
  {
    id: 'email-confirmations',
    name: 'Email Confirmations',
    provider: 'Gmail',
    description: 'Sends booking confirmations.',
    icon: 'Mail',
    mcpTools: ['Send_a_message_in_Gmail'],
  },
  {
    id: 'calendar-booking',
    name: 'Calendar Booking',
    provider: 'Google Calendar',
    description: 'Creates class and session reminders.',
    icon: 'Calendar',
    mcpTools: ['Create_an_event_in_Google_Calendar'],
  },
  {
    id: 'calculator',
    name: 'Calculator',
    provider: 'Nutrition & Billing',
    description: 'BMI, calories, protein needs, discounts and installments.',
    icon: 'Calculator',
    mcpTools: ['Calculator'],
  },
  {
    id: 'live-search',
    name: 'Live Search',
    provider: 'Tavily',
    description: 'Finds locations and trusted health information.',
    icon: 'Search',
    mcpTools: ['Search_the_web_in_Tavily'],
  },
  {
    id: 'health-info',
    name: 'Health Info',
    provider: 'WHO / Wikipedia',
    description: 'General wellness guidance.',
    icon: 'HeartPulse',
    mcpTools: ['Wikipedia', 'HTTP_Request'],
  },
];

export const QUICK_CHAT_SUGGESTIONS = [
  'Opening hours',
  'Membership prices',
  "Today's classes",
  'Calculate my BMI',
  'Book a class',
  'Where are you located?',
] as const;

export const CHAT_GREETING =
  "Hi! I'm the FitLife assistant. To get started, please share your Full Name, Email, Contact number, Gender and Preferred Service.";
