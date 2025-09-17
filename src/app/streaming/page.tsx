'use client';
import { LiveStreamCard } from '@/components/guardian-angel/live-stream-card';
import { PublicAlertCard } from '@/components/guardian-angel/public-alert-card';

export default function StreamingPage() {
  return (
    <div className="flex justify-center items-start p-4 md:p-6 lg:p-8 h-full">
      <div className="w-full max-w-md space-y-6">
        <LiveStreamCard />
        <PublicAlertCard />
      </div>
    </div>
  );
}
