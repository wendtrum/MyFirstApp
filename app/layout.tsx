import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Client Portal MVP',
  description: 'Password-protected client portal with deck-as-data.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
