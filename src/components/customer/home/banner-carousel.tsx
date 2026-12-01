"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type TouchEvent,
  type TransitionEvent,
} from "react";
import { cn } from "@/lib/utils";

const BANNERS = [
  {
    src: "/banner/banner-01.webp",
    alt: "JAMS Logistics - jasa pengiriman frozen food area Depok, aman, cepat, dan terpercaya.",
  },
  {
    src: "/banner/banner-02.webp",
    alt: "Pengiriman frozen food area Depok untuk UMKM, reseller, dan kebutuhan rumah tangga.",
  },
  {
    src: "/banner/banner-03.webp",
    alt: "Solusi pengiriman frozen food area Depok dengan suhu dingin yang terjaga sampai tujuan.",
  },
  {
    src: "/banner/banner-04.webp",
    alt: "Solusi praktis pengiriman frozen food UMKM area Depok.",
  },
  {
    src: "/banner/banner-05.webp",
    alt: "Pengiriman frozen food UMKM area Depok, aman, cepat, dan tetap beku.",
  },
  {
    src: "/banner/banner-06.webp",
    alt: "Jasa pengiriman frozen food UMKM area Depok.",
  },
] as const;

const SLIDES = [BANNERS[BANNERS.length - 1], ...BANNERS, BANNERS[0]] as const;
const AUTOPLAY_MS = 4500;

let reducedMotionQuery: MediaQueryList | null = null;

function getReducedMotionQuery() {
  if (!reducedMotionQuery) {
    reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  }
  return reducedMotionQuery;
}

function subscribeReducedMotion(onChange: () => void) {
  const query = getReducedMotionQuery();
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot() {
  return getReducedMotionQuery().matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function BannerCarousel() {
  const [position, setPosition] = useState(1);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const resetTimer = useRef<number | null>(null);
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const activeIndex = (position - 1 + BANNERS.length) % BANNERS.length;

  const goTo = useCallback((target: number) => {
    setAnimate(true);
    setPosition(target + 1);
  }, []);

  const goNext = useCallback(() => {
    setAnimate(true);
    setPosition((current) => Math.min(current + 1, BANNERS.length + 1));
  }, []);

  const goPrev = useCallback(() => {
    setAnimate(true);
    setPosition((current) => Math.max(current - 1, 0));
  }, []);

  useEffect(() => {
    if (paused || reduceMotion) return;

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setAnimate(true);
        setPosition((current) => Math.min(current + 1, BANNERS.length + 1));
      }
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [position, paused, reduceMotion]);

  useEffect(() => {
    return () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    };
  }, []);

  function handleTransitionEnd(event: TransitionEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;

    if (position === BANNERS.length + 1) {
      setAnimate(false);
      setPosition(1);
    } else if (position === 0) {
      setAnimate(false);
      setPosition(BANNERS.length);
    } else {
      return;
    }

    if (resetTimer.current) window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setAnimate(true), 30);
  }

  function handleTouchStart(event: TouchEvent<HTMLElement>) {
    setPaused(true);
    touchStartX.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLElement>) {
    const start = touchStartX.current;
    touchStartX.current = null;
    setPaused(false);

    if (start === null) return;
    const end = event.changedTouches[0]?.clientX ?? start;
    const delta = end - start;
    if (Math.abs(delta) < 40) return;

    if (delta < 0) goNext();
    else goPrev();
  }

  function handleTouchCancel() {
    touchStartX.current = null;
    setPaused(false);
  }

  return (
    <section
      aria-label="Banner JAMS Logistics"
      aria-roledescription="carousel"
      className="relative isolate overflow-hidden rounded-[20px] border border-line/70 bg-[#eaf5ff] shadow-[0_18px_36px_-28px_rgba(24,74,120,0.38)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
    >
      <div className="relative aspect-[2/1] w-full overflow-hidden touch-pan-y">
        <div
          className={cn(
            "flex h-full w-full",
            animate && !reduceMotion && "transition-transform duration-500 ease-out",
          )}
          style={{ transform: `translateX(-${position * 100}%)` }}
          onTransitionEnd={handleTransitionEnd}
        >
          {SLIDES.map((banner, slideIndex) => {
            const realIndex = (slideIndex - 1 + BANNERS.length) % BANNERS.length;

            return (
              <div
                key={`${banner.src}-${slideIndex}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${realIndex + 1} dari ${BANNERS.length}`}
                aria-hidden={slideIndex !== position}
                className="relative h-full w-full shrink-0"
              >
                <Image
                  src={banner.src}
                  alt={banner.alt}
                  fill
                  preload={slideIndex === 1}
                  loading="eager"
                  sizes="(max-width: 560px) calc(100vw - 32px), 488px"
                  quality={88}
                  className="object-cover"
                />
              </div>
            );
          })}
        </div>

        <div className="absolute inset-x-0 bottom-2.5 z-20 flex justify-center">
          <div className="flex items-center rounded-full bg-black/25 px-1.5 backdrop-blur-sm">
            {BANNERS.map((banner, bannerIndex) => {
              const active = bannerIndex === activeIndex;

              return (
                <button
                  key={banner.src}
                  type="button"
                  onClick={() => goTo(bannerIndex)}
                  aria-label={`Tampilkan banner ${bannerIndex + 1}`}
                  aria-current={active ? "true" : undefined}
                  className="grid h-5 place-items-center px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span
                    className={cn(
                      "block h-1.5 rounded-full transition-all duration-300",
                      active ? "w-5 bg-white" : "w-1.5 bg-white/55 hover:bg-white/85",
                    )}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
