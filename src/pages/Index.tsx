import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ContactForm from '@/components/ContactForm';
import FogLayer from '@/components/FogLayer';
import heroBg from '@/assets/hero-bg.jpg';

gsap.registerPlugin(ScrollTrigger);

const Index = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const brandTextRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const formSectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial animation - brand appears
      const tl = gsap.timeline();

      tl.fromTo(
        brandTextRef.current,
        { opacity: 0, scale: 1.1, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 2, ease: 'power3.out' }
      )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out' },
          '-=1'
        );

      // Scroll-triggered animations
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=150%',
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Brand text moves up, scales down, and fades
      scrollTl
        .to(brandRef.current, {
          y: '-30vh',
          scale: 0.7,
          opacity: 0,
          duration: 1,
          ease: 'power2.inOut',
        })
        // Background zooms forward (parallax depth)
        .to(
          bgRef.current,
          {
            scale: 1.3,
            duration: 1,
            ease: 'power2.inOut',
          },
          0
        )
        // Overlay darkens for form visibility
        .to(
          overlayRef.current,
          {
            opacity: 1,
            duration: 0.5,
          },
          0.3
        )
        // Form slides up from bottom
        .fromTo(
          formRef.current,
          {
            y: '100vh',
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
          },
          0.4
        );
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* SEO */}
      <title>Afif Luxury Estates | Exclusive Private Property Advisory</title>
      <meta
        name="description"
        content="Afif Luxury Estates offers exclusive access to the world's most prestigious properties. Connect with our private property advisors for bespoke real estate solutions."
      />

      <div className="bg-obsidian min-h-[250vh]">
        {/* Main container - pinned during scroll */}
        <div
          ref={containerRef}
          className="relative h-screen w-full overflow-hidden"
        >
          {/* Background image with parallax */}
          <div
            ref={bgRef}
            className="absolute inset-0 scale-110"
            style={{
              backgroundImage: `url(${heroBg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'blur(2px)',
            }}
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 gradient-overlay" />

          {/* Dark overlay for form section */}
          <div
            ref={overlayRef}
            className="absolute inset-0 opacity-0"
            style={{
              background: 'hsla(0, 0%, 4%, 0.7)',
            }}
          />

          {/* Fog layers */}
          <FogLayer />

          {/* Vignette effect */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              boxShadow: 'inset 0 0 200px 100px hsla(0, 0%, 0%, 0.8)',
            }}
          />

          {/* Brand name - center positioned */}
          <div
            ref={brandRef}
            className="absolute inset-0 flex flex-col items-center justify-center z-10"
          >
            <h1
              ref={brandTextRef}
              className="brand-text text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-center opacity-0"
            >
              Afif Luxury Estates
            </h1>
            <p
              ref={subtitleRef}
              className="brand-text-subtle text-xs sm:text-sm md:text-base mt-6 md:mt-8 uppercase opacity-0"
            >
              Private Property Advisory
            </p>

            {/* Scroll indicator */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-60">
              <span className="text-xs uppercase tracking-[0.3em] text-foreground/50 font-body">
                Scroll
              </span>
              <div className="w-px h-12 bg-gradient-to-b from-gold/50 to-transparent" />
            </div>
          </div>

          {/* Contact form section */}
          <div
            ref={formSectionRef}
            className="absolute inset-0 flex items-center justify-center z-20 px-4 md:px-8"
          >
            <ContactForm formRef={formRef} />
          </div>
        </div>

        {/* Footer */}
        <footer className="py-12 text-center">
          <p className="text-xs text-muted-foreground tracking-widest uppercase font-body">
            © 2024 Afif Luxury Estates. All Rights Reserved.
          </p>
        </footer>
      </div>
    </>
  );
};

export default Index;
