import React, { useEffect, useState, lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import PageLoader from './Components/Shared/PageLoader';
import SEO from './utils/SEO';
import Navbar       from './Components/Navbar/Navbar';
import Hero         from './Components/Hero/Hero';
import MissionVision from './Components/MissionVision/MissionVision';
import Services     from './Components/Services/Services';
import WhyUs        from './Components/WhyUs/WhyUs';
import ChooseUs     from './Components/ChooseUs/ChooseUs';
import PremiumResidencies from './Components/PremiumResidencies/PremiumResidencies';
import Projects     from './Components/Projects/Projects';
import About        from './Components/About/About';
import Contact      from './Components/Contact/Contact';
import StatsBar      from './Components/StatsBar/StatsBar';
import Footer       from './Components/Footer/Footer';
import './styles/globals.css';

/* ── Lazy loaded pages ── */
const AboutPage               = lazy(() => import('./Pages/About/About'));
const ContactUsPage           = lazy(() => import('./Pages/ContactUs/ContactUs'));
const PortfolioPage           = lazy(() => import('./Pages/Portfolio/Portfolio'));
const PortalPage              = lazy(() => import('./Pages/Portal/Portal'));
const ClientPortalPage        = lazy(() => import('./Pages/ClientPortal/ClientPortal'));
const AlignmentSession        = lazy(() => import('./Pages/AlignmentSession/AlignmentSession'));
const PremiumPlottedResidences = lazy(() => import('./Pages/Services/PremiumPlottedResidences'));
const LuxuryPalaceHouses      = lazy(() => import('./Pages/Services/LuxuryPalaceHouses'));
const LargeLuxuryFarmHouses   = lazy(() => import('./Pages/Services/LargeLuxuryFarmHouses'));
const LuxuryResidential       = lazy(() => import('./Pages/Services/LuxuryResidential'));
const ProjectDetailPage       = lazy(() => import('./Pages/ProjectDetail/ProjectDetail'));
const BlogPage                = lazy(() => import('./Components/BlogPage/Blog'));
const BlogDetailPage          = lazy(() => import('./Components/BlogPage/BlogDetail'));

/* ── WhatsApp Float Button ── */
const WhatsAppButton = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href="https://wa.me/917657945469"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      style={{
        position:        'fixed',
        bottom:          scrolled ? '100px' : '36px',
        right:           '36px',
        zIndex:          999,
        width:           '52px',
        height:          '52px',
        borderRadius:    '50%',
        background:      '#25D366',
        display:         'flex',
        alignItems:      'center',
        justifyContent:  'center',
        boxShadow:       '0 4px 20px rgba(37,211,102,0.45)',
        transition:      'bottom 0.4s ease, transform 0.3s ease, box-shadow 0.3s ease',
        textDecoration:  'none',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px) scale(1.08)';
        e.currentTarget.style.boxShadow = '0 8px 32px rgba(37,211,102,0.6)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0) scale(1)';
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(37,211,102,0.45)';
      }}
    >
      <svg width="26" height="26" viewBox="0 0 24 24" fill="#ffffff" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </a>
  );
};

/* ── Back To Top Button ── */
const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    window.history.replaceState(null, '', '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={handleClick}
      aria-label="Back to top"
      className="back-to-top-btn"
      style={{
        position:       'fixed',
        bottom:         '36px',
        right:          '36px',
        zIndex:         999,
        width:          '52px',
        height:         '52px',
        background:     'transparent',
        border:         'none',
        cursor:         'pointer',
        padding:        0,
        opacity:         visible ? 1 : 0,
        transform:       visible ? 'translateY(0) rotate(0deg)' : 'translateY(20px) rotate(-10deg)',
        pointerEvents:   visible ? 'all' : 'none',
        transition:     'opacity 0.4s ease, transform 0.4s ease',
      }}
    >
      <svg
        width="52"
        height="52"
        viewBox="0 0 52 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'block', overflow: 'visible' }}
      >
        {/* Outer rotating ring */}
        <circle
          cx="26" cy="26" r="24"
          stroke="rgba(233,161,2,0.25)"
          strokeWidth="1"
          fill="none"
        />
        {/* Gold filled circle */}
        <circle
          cx="26" cy="26" r="20"
          fill="#E9A102"
        />
        {/* Arrow up */}
        <path
          d="M26 33 L26 19 M19 26 L26 19 L33 26"
          stroke="#000000"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
};

/* ── Page Layout ── */
const HomePage = () => (
  <>
    <SEO 
      title="Box BuildTech | Smart Construction & Building Solutions in Chandigarh"
      description="BOX Buildtech is a trusted construction company in Chandigarh offering luxury villa construction, design & build services, and system-driven project management across Chandigarh, Mohali & New Chandigarh."
      canonical="/"
    />
    <Hero />
    <MissionVision />
    {/* <StatsBar /> */}
    <Services />
    <WhyUs />
    <ChooseUs />
    <PremiumResidencies />
    <Projects />
    <About />
    {/* <Testimonials /> */}
    <Contact />
     <StatsBar />
    <Footer />
  </>
);

const AboutFullPage = () => (
  <>
    <SEO 
      title="About Us | Box BuildTech - Leading Construction Company in Chandigarh"
      description="Learn about BOX Buildtech, a trusted construction and development company delivering innovative building solutions across Chandigarh, Mohali & New Chandigarh."
      canonical="/about"
    />
    <Suspense fallback={null}><AboutPage /></Suspense>
    <Footer />
  </>
);

const ContactUsFullPage = () => (
  <>
    <SEO 
      title="Contact Us | Box BuildTech - Get in Touch for Construction Services"
      description="Contact BOX Buildtech for your construction needs in Chandigarh. Call +91-7657945469 or email info@boxbuildtech.com for luxury villa construction and building services."
      canonical="/contact"
    />
    <Suspense fallback={null}><ContactUsPage /></Suspense>
    <Footer />
  </>
);

const PortfolioFullPage = () => (
  <>
    <SEO 
      title="Our Portfolio | Box BuildTech Construction Projects in Chandigarh"
      description="Explore BOX Buildtech's portfolio of luxury villa construction, residential buildings, and premium construction projects in Chandigarh, Mohali & New Chandigarh."
      canonical="/portfolio"
    />
    <Suspense fallback={null}><PortfolioPage /></Suspense>
    <Footer />
  </>
);

const ProjectDetailFullPage = () => (
  <>
    <Suspense fallback={null}><ProjectDetailPage /></Suspense>
    <Footer />
  </>
);

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, '', '/');
    }
    // Hide loader after 2s max (covers fonts + first paint)
    const t = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {loading && <PageLoader />}
      <Routes>
        {/* Client Portal — no main Navbar, has its own sidebar nav */}
        <Route path="/client-portal" element={
          <>
            <SEO 
              title="Client Portal | Box BuildTech"
              description="Access your BOX Buildtech client portal to track your construction project, view documents, and communicate with our team."
              canonical="/client-portal"
            />
            <Suspense fallback={null}><ClientPortalPage /></Suspense>
          </>
        } />

        {/* All other pages — with main Navbar */}
        <Route path="*" element={
          <div style={{ background: '#0a0a0a', color: '#ffffff', overflowX: 'hidden' }}>
            <Navbar />
            <Routes>
              <Route path="/"                                    element={<HomePage />}               />
              <Route path="/about"                               element={<Suspense fallback={null}><AboutFullPage /></Suspense>}     />
              <Route path="/contact"                             element={<Suspense fallback={null}><ContactUsFullPage /></Suspense>} />
              <Route path="/services/luxury-palace-houses"       element={<Suspense fallback={null}>
                <SEO 
                  title="Luxury Palace Houses | Box BuildTech - Premium Villa Construction"
                  description="Experience luxury palace house construction by BOX Buildtech. We build premium villas and palace-style residences in Chandigarh with superior craftsmanship."
                  canonical="/services/luxury-palace-houses"
                />
                <LuxuryPalaceHouses />
              </Suspense>}      />
              <Route path="/services/large-luxury-farm-houses"   element={<Suspense fallback={null}>
                <SEO 
                  title="Large Luxury Farm Houses | Box BuildTech Construction Services"
                  description="Build your dream luxury farm house with BOX Buildtech. Expert construction of large, spacious farm houses in Chandigarh and surrounding areas."
                  canonical="/services/large-luxury-farm-houses"
                />
                <LargeLuxuryFarmHouses />
              </Suspense>}    />
              <Route path="/services/luxury-residential"         element={<Suspense fallback={null}>
                <SEO 
                  title="Luxury Residential Construction | Box BuildTech Chandigarh"
                  description="Premium luxury residential construction services by BOX Buildtech. Building high-end homes and residences in Chandigarh with exceptional quality."
                  canonical="/services/luxury-residential"
                />
                <LuxuryResidential />
              </Suspense>}        />
              <Route path="/services/premium-plotted-residences" element={<Suspense fallback={null}>
                <SEO 
                  title="Premium Plotted Residences | Box BuildTech Design & Build"
                  description="Develop premium plotted residences with BOX Buildtech. Expert design and construction services for plotted developments in Chandigarh region."
                  canonical="/services/premium-plotted-residences"
                />
                <PremiumPlottedResidences />
              </Suspense>} />
              <Route path="/portfolio"                           element={<Suspense fallback={null}><PortfolioFullPage /></Suspense>} />
              <Route path="/projects/:slug"                      element={<ProjectDetailFullPage />} />
              <Route path="/blog"                                element={<Suspense fallback={null}>
                <SEO 
                  title="Blog | Box BuildTech - Construction Insights & Updates"
                  description="Read the latest construction insights, tips, and project updates from BOX Buildtech. Stay informed about building trends in Chandigarh."
                  canonical="/blog"
                />
                <BlogPage />
              </Suspense>} />
              <Route path="/blog/:slug"                          element={<Suspense fallback={null}><BlogDetailPage /></Suspense>} />
              
              <Route path="/portal"                              element={<Suspense fallback={null}>
                <SEO 
                  title="Portal | Box BuildTech"
                  description="Access BOX Buildtech portal for construction services and project management."
                  canonical="/portal"
                />
                <PortalPage />
              </Suspense>}        />
              <Route path="/alignment-session"                   element={<Suspense fallback={null}>
                <SEO 
                  title="Alignment Session | Box BuildTech"
                  description="Schedule an alignment session with BOX Buildtech to discuss your construction project requirements."
                  canonical="/alignment-session"
                />
                <AlignmentSession />
              </Suspense>}  />
              <Route path="*"                                    element={<HomePage />}               />
            </Routes>
            <BackToTop />
            <WhatsAppButton />
          </div>
        } />
      </Routes>
    </>
  );
}
