import { redirect } from 'next/navigation';
import { ONBOARDING_URL } from '@/lib/config';

// Creators can open a storefront now, so the old waitlist page sends everyone to the join site.
// (Old links, ads and the "Sell on Rooted Together" menu item all still land in the right place.)
export default function CreatorsPage() {
  redirect(ONBOARDING_URL);
}
