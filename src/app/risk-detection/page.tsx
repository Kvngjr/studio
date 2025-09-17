'use client';
import { RiskDetectionCard } from '@/components/guardian-angel/risk-detection-card';

export default function RiskDetectionPage() {
  return (
    <div className="flex justify-center items-start p-4 md:p-6 lg:p-8 h-full">
      <div className="w-full max-w-2xl">
        <RiskDetectionCard />
      </div>
    </div>
  );
}
