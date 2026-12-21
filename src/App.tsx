import siteConfig from './config/siteConfig';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProofStrip } from './components/ProofStrip';
import { Services } from './components/Services';
import { CaseStudies } from './components/CaseStudies';
import { Process } from './components/Process';
import { About } from './components/About';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

export default function App() {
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
    </>
  );
}
