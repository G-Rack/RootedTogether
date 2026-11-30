import { notFound } from 'next/navigation';

// Switched off: the Additional Services (prayer, meditation and special requests) are no longer
// offered. Old links now show the normal "not found" page. To bring this back, restore
// ServiceRequestForm here and the Additional Services section in CreatorStorefrontClient.js.
export const metadata = {
  title: 'Daily Prayer Request — Rooted Together',
  robots: { index: false },
};

export default function Page() {
  notFound();
}
