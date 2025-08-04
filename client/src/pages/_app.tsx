import type { AppProps } from 'next/app';
import { useRouter } from 'next/router';
import PatientLayout from '../components/layout/PatientLayout';
import '../index.css';

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();

  if (router.pathname.startsWith('/patient/')) {
    return (
      <PatientLayout>
        <Component {...pageProps} />
      </PatientLayout>
    );
  }

  return <Component {...pageProps} />;
}

export default MyApp;
