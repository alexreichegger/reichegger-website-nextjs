import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>Reichegger Website</title>
      </Head>
      <iframe src="/reichegger-website.html" style={{ width: '100%', height: '100vh', border: 'none' }} />
    </>
  );
}
