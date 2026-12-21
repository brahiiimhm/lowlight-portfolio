import siteConfig from './config/siteConfig';
import { AdminPanel } from './components/AdminPanel';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProofStrip } from './components/ProofStrip';
import { Services } from './components/Services';
import { CaseStudies } from './components/CaseStudies';
import { Process } from './components/Process';
import { About } from './components/About';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';

export default function App() {
  const isAdmin = window.location.pathname.replace(/\/+$/, '') === '/admin';

  if (isAdmin) {
    return <AdminPanel config={siteConfig} />;
  }

  return (
    <>
      <Header config={siteConfig} />
      <main>
        <Hero config={siteConfig} />
        <ProofStrip config={siteConfig} />
        <Services config={siteConfig} />
        <CaseStudies config={siteConfig} />
        <Process config={siteConfig} />
        <About config={siteConfig} />
        <CTA config={siteConfig} />
      </main>
      <Footer config={siteConfig} />
      <WhatsAppButton config={siteConfig} />
    </>
  );
}
