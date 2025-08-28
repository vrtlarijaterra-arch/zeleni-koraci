import dynamic from 'next/dynamic';

const Demo = dynamic(() => import('../src/ZeleniKoraciDemo'), { ssr: false });

export default function Home() {
  return <Demo />;
}
