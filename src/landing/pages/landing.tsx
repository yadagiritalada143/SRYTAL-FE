import Header from '@landing/components/header/header';
import Main from '@landing/components/main/main';
import Footer from '@landing/components/footer/footer';
import About from '@landing/components/about/about';
import Services from '@landing/components/services/services';
import PromoBanner from '@landing/components/promo/promo';
import WhyChooseUs from '@landing/components/choose/choose';
import ContactComponent from '@landing/components/contact/contact';
import Technologies from '@landing/components/technologies/technologies';
import VisitorCount from '@landing/components/count/count';
import { useMediaQuery } from '@mantine/hooks';
import { Suspense } from 'react';
import { LazySection } from '@hooks/lazy-loading';
import ScrollToTop from '@components/common/scroll-to-top/ScrollToTop';
import {
  SeasonalLandingEffects,
  WinterLandscapeDivider,
  useSeasonalTheme
} from '@components/common/seasonal';

const Landing = () => {
  const isSmallScreen = useMediaQuery('(max-width: 768px)');
  const { config, isSnowActive } = useSeasonalTheme();
  return (
    <div
      id='landing-root'
      className={`relative w-full min-h-screen bg-gray-900 text-white overflow-x-hidden ${
        isSnowActive && config.showFrost ? 'seasonal-winter-active' : ''
      }`}
    >
      <SeasonalLandingEffects />
      <div className='fixed top-10 left-10 w-32 h-32 bg-purple-500 rounded-full opacity-50 animate-move1'></div>
      <div className='fixed top-20 right-10 w-40 h-40 bg-pink-500 rounded-full opacity-50 animate-move2'></div>
      <div className='fixed bottom-10 left-20 w-48 h-48 bg-blue-500 rounded-full opacity-50 animate-move3'></div>

      <div
        className='relative flex flex-col justify-between'
        style={{
          backgroundImage: 'url(/wal2.jpg)',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center center',
          backgroundAttachment: 'fixed',
          height: isSmallScreen ? '112dvh' : '110dvh'
        }}
      >
        <Header />
        <Main />
        {isSnowActive && config.showFrost && (
          <div
            aria-hidden='true'
            className='seasonal-hero-mist pointer-events-none absolute inset-x-0 bottom-0 h-28 z-10'
          />
        )}
      </div>

      <div className=' py-6 w-full '>
        <About />
      </div>
      <div className='py-6 w-full '>
        <Technologies />
      </div>
      <div className=' py-6 w-full mx-auto'>
        <Services />
      </div>

      <div className=' py-6 w-full mx-auto'>
        <PromoBanner />
      </div>

      <div className=' py-6 w-full max-w-6xl mx-auto'>
        <WhyChooseUs />
      </div>
      <Suspense fallback={<div className='text-center'>Loading About...</div>}>
        <LazySection>
          <div className=' py-6 w-full mx-auto'>
            <VisitorCount />
          </div>
        </LazySection>
      </Suspense>

      <div className=' py-6 w-full mx-auto'>
        <ContactComponent />
      </div>

      <div className='w-full mt-10 border-t border-slate-800/80 bg-slate-950/60'>
        {isSnowActive && (
          <WinterLandscapeDivider showSnowman={config.showSnowman} />
        )}
        <Footer />
      </div>

      <ScrollToTop />
    </div>
  );
};

export default Landing;
