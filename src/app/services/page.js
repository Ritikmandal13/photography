'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ServicesPageRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/#services');
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-charcoal-dark">
      <div className="w-16 h-16 rounded-full border-2 border-gold/20 border-t-gold animate-spin" />
    </div>
  );
}

