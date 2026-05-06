import dynamic from 'next/dynamic';

const ConnectClient = dynamic(() => import('@/components/ConnectClient'), {
  ssr: false,
});

export default function Page() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        padding: '48px 16px',
      }}
    >
      <ConnectClient />
    </main>
  );
}
