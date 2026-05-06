import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Wormhole Connect Demo',
  description: 'Next.js + Wormhole Connect with WHT29 NTT route',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: '#0b0d12' }}>{children}</body>
    </html>
  );
}
