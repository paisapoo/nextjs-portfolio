import SiteHeader from './_section/site-header';
import Hero from './_section/hero';
import SkillBand from './_section/skill-band';
import Services from './_section/services';
import About from './_section/about';
import Work from './_section/work';
import Experience from './_section/experience';
import Toolkit from './_section/toolkit';
import Contact from './_section/contact';
import SiteFooter from './_section/site-footer';

// Content comes from Firebase; refresh at most hourly (admin saves refresh instantly).
export const revalidate = 3600;

export default function Home() {
  return (
    <div className='overflow-x-clip'>
      <SiteHeader />
      <main>
        <Hero />
        <SkillBand />
        <Services />
        <About />
        <Work />
        <Experience />
        <Toolkit />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
