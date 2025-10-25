import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hotel Indigo Bali Seminyak Beach',
  description: 'Boutique hotel steps from Seminyak beach front',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
