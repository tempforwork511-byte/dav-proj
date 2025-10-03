'use client';
import React, { useState } from 'react';
import { AppHeader } from '@/components/app-header';
import { AppSidebar } from '@/components/app-sidebar';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [region, setRegion] = useState('world');

  const handleRegionChange = (newRegion: string) => {
    setRegion(newRegion);
  };
  
  // A bit of a hack to pass the state down to the page
  const childrenWithProps = React.Children.map(children, child => {
    if (React.isValidElement(child)) {
      return React.cloneElement(child, { region, onRegionChange: handleRegionChange } as any);
    }
    return child;
  });


  return (
    <div className="grid min-h-screen w-full lg:grid-cols-[280px_1fr]">
      <AppSidebar onRegionChange={handleRegionChange} region={region} />
      <div className="flex flex-col">
        <AppHeader />
        <main className="flex-1 overflow-auto bg-background p-4 sm:p-6 md:p-8">
          {childrenWithProps}
        </main>
      </div>
    </div>
  );
}
