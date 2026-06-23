import { FaqItem } from './types';

export const FAQS: FaqItem[] = [
  {
    id: 'general-1',
    question: 'What is RepStryde?',
    category: 'General',
    answer:
      'RepStryde is a fitness platform that connects athletes, trainers, and nutritionists. You can track workouts and nutrition solo, or connect with a coach who can view the data you choose to share in real time.',
  },
  {
    id: 'general-2',
    question: 'Is RepStryde really free?',
    category: 'General',
    answer:
      'Yes. Version 1.0 of RepStryde is completely free, with no ads and no paid tiers. Future versions may introduce optional paid features for trainers and nutritionists, but core tracking will remain free for athletes.',
  },
  {
    id: 'general-3',
    question: 'What are the system requirements?',
    category: 'General',
    answer: 'RepStryde requires iOS 14+ or Android 11+. A web app is also planned.',
  },
  {
    id: 'accounts-1',
    question: 'How do I create an account?',
    category: 'Accounts',
    answer:
      'Download the app once it is available, sign up with your email, and choose your account type: athlete, trainer, or nutritionist.',
  },
  {
    id: 'accounts-2',
    question: 'How do I delete my account?',
    category: 'Accounts',
    answer:
      'You can delete your account at any time from Settings > Account > Delete Account. This permanently removes your data in accordance with our Privacy Policy.',
  },
  {
    id: 'accounts-3',
    question: 'Can I have multiple accounts?',
    category: 'Accounts',
    answer:
      'Each email address supports one account. If you are both an athlete and a trainer, contact support for guidance on managing both roles.',
  },
  {
    id: 'tracking-1',
    question: 'Can I use RepStryde without a coach?',
    category: 'Tracking',
    answer:
      'Yes. RepStryde works fully solo. You can log workouts, nutrition, and progress without ever connecting to a trainer or nutritionist.',
  },
  {
    id: 'tracking-2',
    question: 'How do I log a workout?',
    category: 'Tracking',
    answer:
      'Open the workout tab, select or create an exercise, and log your sets, reps, weight, and RIR as you go. Personal records are tracked automatically.',
  },
  {
    id: 'tracking-3',
    question: 'How accurate is nutrition data?',
    category: 'Tracking',
    answer:
      'Nutrition data is powered by FatSecret and USDA databases, covering hundreds of thousands of foods with barcode scanning support.',
  },
  {
    id: 'coaches-1',
    question: 'What data do coaches see?',
    category: 'Coaches',
    answer:
      'Only what you choose to share. You control visibility per data type — workouts, nutrition, or metrics — and can disconnect from a coach at any time.',
  },
  {
    id: 'coaches-2',
    question: 'Can I disconnect from a coach?',
    category: 'Coaches',
    answer:
      "Yes, at any time from your connections settings. Disconnecting immediately revokes the coach's access to your shared data.",
  },
  {
    id: 'privacy-1',
    question: 'How is my data secured?',
    category: 'Privacy',
    answer:
      'Data is encrypted in transit and at rest. See our Privacy Policy for full details on our security practices.',
  },
  {
    id: 'privacy-2',
    question: 'Do you sell my data?',
    category: 'Privacy',
    answer: 'No. We never sell your personal data to third parties.',
  },
  {
    id: 'privacy-3',
    question: 'Who owns my data?',
    category: 'Privacy',
    answer: 'You do. You can export or delete your data at any time.',
  },
  {
    id: 'technical-1',
    question: 'Does the app work offline?',
    category: 'Technical',
    answer:
      'Offline access is coming soon. Currently, an internet connection is required to sync data in real time.',
  },
  {
    id: 'technical-2',
    question: 'Can I delete my account?',
    category: 'Accounts',
    answer: 'Yes, anytime from Settings > Account > Delete Account.',
  },
];
