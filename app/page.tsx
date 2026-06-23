import type { Metadata } from 'next';
import { Home } from '@/components/home/Home';

export const metadata: Metadata = {
  title: 'RepStryde | Workouts, Nutrition & Coaches in One App',
  description:
    'Stop sending WhatsApp screenshots. Log workouts and meals — coaches see it live. Total privacy control. Free in v1.0.',
  openGraph: {
    title: 'RepStryde — The app serious lifters and coaches actually use',
    description: 'Workouts, nutrition, real-time coach visibility and cycle tracking. All in one place.',
  },
};

export default function HomePage() {
  return <Home />;
}
