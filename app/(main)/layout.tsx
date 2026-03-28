import React from 'react';
import { Navbar } from '@/components/layouts/Navbar/Navbar';
import { Footer } from '@/components/layouts/Footer/Footer';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
