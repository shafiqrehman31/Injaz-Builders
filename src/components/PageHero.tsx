import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getFallbackMediaUrl, resolveMediaUrl } from '../data/mediaAssets';

interface PageHeroProps {
  title: string;
  subtitle: string;
  breadcrumb: string;
  image?: string;
}

export const PageHero: React.FC<PageHeroProps> = ({
  title,
  subtitle,
  breadcrumb,
  image = '/images/pdf_extracted/img_158_3000x1688.jpg',
}) => {
  const { dir, t } = useLanguage();
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const Chevron = dir === 'rtl' ? ChevronLeft : ChevronRight;
  const resolvedImage = resolveMediaUrl(image, '/images/pdf_extracted/img_158_3000x1688.jpg');

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-[#0A3642] text-white py-16 sm:py-20 lg:py-24 border-b border-slate-200"
    >
      {/* Parallax Image Layer — Full Clarity */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 pointer-events-none will-change-transform"
        aria-hidden="true"
      >
        <img
          src={resolvedImage}
          alt=""
          referrerPolicy="no-referrer"
          onError={(e) => {
            const target = e.currentTarget;
            if (!target.dataset.fallbackApplied) {
              target.dataset.fallbackApplied = '1';
              target.src = getFallbackMediaUrl(resolvedImage) || '/images/pdf_extracted/img_158_3000x1688.jpg';
            }
          }}
          className="w-full h-[125%] -top-[10%] relative object-cover opacity-100"
        />
      </motion.div>

      {/* 30% Dark Layer + Directional Contrast Scrim for Crisp White Text */}
      <div
        className="absolute inset-0 bg-black/30 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#084C60]/80 via-[#0A627A]/55 to-[#084C60]/30 lg:from-[#084C60]/78 lg:via-[#0A627A]/48 lg:via-55% lg:to-[#084C60]/22 rtl:bg-gradient-to-l pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#084C60]/45 via-transparent to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-architectural-grid opacity-55 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-[#D6F4FC] font-semibold mb-4">
          <Link to="/" className="hover:text-white transition-colors">
            {t('Home', 'الرئيسية')}
          </Link>
          <Chevron className="w-3.5 h-3.5 text-white/60" aria-hidden="true" />
          <span className="text-white/95">{breadcrumb}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-3xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-100 max-w-2xl leading-relaxed font-normal drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
          {subtitle}
        </p>
      </div>
    </section>
  );
};
