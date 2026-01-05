import { useEffect, useRef } from 'react';

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-5 sm:px-6 md:px-8 py-8 sm:py-12 md:py-24 mobile-safe-top mobile-safe-bottom">
      <div className="w-full max-w-[480px] fade-in">
        <div ref={heroRef} className="space-y-6 sm:space-y-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-charcoal mb-6 sm:mb-8 leading-tight tracking-tight">
            justpickone
          </h1>
          
          <div className="space-y-5 sm:space-y-6 text-base sm:text-lg leading-relaxed text-charcoal break-words">
            <p>
              you know that moment when someone asks "what do you want to eat?" and your brain.exe has stopped working? 💀
            </p>
            <p>
              or when you're scrolling through netflix for 67 minutes and still can't decide? we've been there.
            </p>
            <p>
              so made a thing. it's basically a stash of your preferences—food you actually like, movies you'd watch, things you're down to do—all in one place, ready to share.
            </p>
            <p className="pt-2">
              <strong>no more "idk, you pick." now you can say "here, pick from this."</strong>
            </p>
          </div>

          <div className="pt-8 sm:pt-10">
            <button
              onClick={onStart}
              className="w-full px-6 py-4 bg-charcoal text-beige-light rounded-lg font-medium text-base active:bg-soft-black active:scale-[0.98] transition-all duration-200 shadow-[0_2px_8px_rgba(58,53,46,0.12)] touch-manipulation min-h-[52px]"
            >
              make your stash
            </button>
          </div>
        </div>
      </div>

      <footer className="mt-12 sm:mt-16 md:mt-24 text-sm text-charcoal/60 px-4 text-center">
        <p>
          made with justpickone by{' '}
          <a 
            href="https://instagram.com/tansgrid" 
            target="_blank" 
            rel="noopener noreferrer"
            className="underline hover:text-charcoal transition-colors"
          >
            tanisha
          </a>
          {' '}(and probably too much matcha 🍵)
        </p>
      </footer>
    </div>
  );
}

