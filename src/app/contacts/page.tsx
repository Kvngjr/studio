'use client';
import { TrustedContactsCard } from '@/components/guardian-angel/trusted-contacts-card';

export default function ContactsPage() {
  return (
    <div className="flex justify-center items-start p-4 md:p-6 lg:p-8 h-full">
      <div className="w-full max-w-md">
        <TrustedContactsCard />
      </div>
    </div>
  );
}
