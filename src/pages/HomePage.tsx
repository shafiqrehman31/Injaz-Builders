import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  FileDown,
  ShieldCheck,
  Building2,
  Users,
  Award,
  ExternalLink,
  Truck,
  Wrench,
  Maximize2,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';
import { COMPANY_INFO } from '../data/translations';
import {
  ATTACHED_FIELD_GALLERY_ITEMS,
  ATTACHED_SCAFFOLDING_GALLERY_ITEMS,
  CORE_ACTIVITIES_LIST,
  mergeDisplayServices,
  ProjectItem,
  RENTAL_CREW_PHOTOS,
  RENTAL_HEAVY_EQUIPMENT_LIST,
  RENTAL_UTILITY_VEHICLES_LIST,
} from '../data/companyData';
import { ResilientImage } from '../components/ResilientImage';
import { ProjectDetailModal } from '../components/ProjectDetailModal';
import { CredentialsSection } from '../components/CredentialsSection';
import { MEDIA_ASSETS } from '../data/mediaAssets';

export const HomePage: React.FC = () => {
  const { dir, t } = useLanguage();
  const { settings, services, projects, clients, gallery } = useCms();
  const heroRef = useRef<HTMLElement | null>(null);
  const [activeCategory, setActiveCategory] = useState<'all' | ProjectItem['category']>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [rentalZoomPhoto, setRentalZoomPhoto] = useState<(typeof RENTAL_CREW_PHOTOS)[number] | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Parallax transform for hero background photography and subtle gradient layer
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const gradientY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const displayServices = useMemo(() => mergeDisplayServices(services), [services]);

  const featuredDivisionIds = ['fencing', 'scaffolding'];
  const featuredDivisions = useMemo(() => {
    const picked = featuredDivisionIds
      .map((id) => displayServices.find((s) => s.id === id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s));
    return picked.length >= 2 ? picked : displayServices.slice(0, 2);
  }, [displayServices]);

  const secondaryDivisions = useMemo(() => {
    const featuredSet = new Set(featuredDivisions.map((s) => s.id));
    return displayServices.filter((s) => !featuredSet.has(s.id));
  }, [displayServices, featuredDivisions]);

  const totalGalleryCount = useMemo(() => {
    const srcs = new Set(gallery.map((g) => g.src));
    for (const item of [...ATTACHED_FIELD_GALLERY_ITEMS, ...ATTACHED_SCAFFOLDING_GALLERY_ITEMS]) {
      srcs.add(item.src);
    }
    return srcs.size;
  }, [gallery]);

  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const featuredClients = clients.slice(0, 12);

  return (
    <div>
      {/* 1. HERO SECTION WITH CLEAR INFRASTRUCTURE SHOWCASE & BALANCED DARK SCRIM */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-[#0A3642] text-white min-h-[560px] lg:min-h-[650px] flex items-center border-b border-slate-200"
      >
        {/* Parallax Architectural Photography Layer — Full Clarity */}
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-0 pointer-events-none will-change-transform"
          aria-hidden="true"
        >
          <img
            src={MEDIA_ASSETS.heroSaudiInfra}
            alt=""
            referrerPolicy="no-referrer"
            onError={(e) => {
              const target = e.currentTarget;
              if (!target.dataset.fallbackApplied) {
                target.dataset.fallbackApplied = '1';
                target.src = '/images/pdf_extracted/img_158_3000x1688.jpg';
              }
            }}
            className="w-full h-[125%] -top-[8%] relative object-cover opacity-100"
          />
        </motion.div>

        {/* 30% Dark Layer + Directional Dark-Teal Scrim for Crisp White Text */}
        <div
          className="absolute inset-0 bg-black/30 pointer-events-none"
          aria-hidden="true"
        />
        <motion.div
          style={{ y: gradientY }}
          className="absolute inset-0 bg-gradient-to-r from-[#084C60]/80 via-[#0A627A]/56 to-[#084C60]/30 lg:from-[#084C60]/78 lg:via-[#0A627A]/48 lg:via-55% lg:to-[#084C60]/20 rtl:bg-gradient-to-l pointer-events-none will-change-transform"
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

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-8 space-y-6">
              <p className="text-sm font-semibold text-[#D6F4FC] tracking-wide">
                {t(
                  'Al Jubail, Kingdom of Saudi Arabia · CR 2031111153 · ISO 9001 & 27001 Certified',
                  'الجبيل، المملكة العربية السعودية · سجل تجاري 2031111153 · معتمدون بشهادات ISO 9001 و 27001'
                )}
              </p>

              <h1 className="text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[1.12] rtl:leading-[1.35] tracking-tight text-white max-w-3xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                {t(settings.heroTitleEn, settings.heroTitleAr)}
              </h1>

              <p className="text-base sm:text-lg text-slate-100 leading-relaxed max-w-2xl font-normal drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
                {t(settings.heroSubtitleEn, settings.heroSubtitleAr)}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0E83A3] bg-white hover:bg-[#DAEFF5] rounded transition-colors shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9EE0F2]"
                >
                  <span>{t('Explore Our Projects', 'استعرض مشاريعنا')}</span>
                  <Arrow className="w-4 h-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#084C60]/55 hover:bg-[#084C60]/80 backdrop-blur-sm border border-white/35 hover:border-white/75 rounded transition-colors shadow-sm"
                >
                  <span>{t('Request a Tender Proposal', 'اطلب عرض أسعار')}</span>
                </Link>

                <a
                  href={COMPANY_INFO.profilePdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#D6F4FC] hover:text-white bg-[#084C60]/40 hover:bg-[#084C60]/65 backdrop-blur-sm border border-white/15 rounded transition-colors"
                >
                  <FileDown className="w-4 h-4" aria-hidden="true" />
                  <span>{t('Company Profile (PDF)', 'الملف التعريفي (PDF)')}</span>
                </a>
              </div>
            </div>

            {/* Right Architectural Identity Frame */}
            <div className="hidden lg:flex lg:col-span-4 justify-end">
              <div className="w-full max-w-xs bg-white/90 backdrop-blur-md border border-white rounded-lg p-10 text-center shadow-[0_20px_50px_-12px_rgba(14,131,163,0.18)]">
                <img
                  src="/images/logo-dark.png"
                  alt={t('Injaz Builders Official Logo', 'الشعار الرسمي لإنجاز للمقاولات')}
                  className="h-32 w-auto mx-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-COLUMN KEY METRICS BAND (Full-width row immediately below hero) */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x rtl:lg:divide-x-reverse lg:divide-slate-200">
            <div className="flex items-start gap-3.5 lg:pe-6">
              <div className="w-10 h-10 rounded-lg bg-[#E4F3F7] flex items-center justify-center shrink-0">
                <Users className="w-5 h-5 text-[#0E83A3]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-[#0E83A3] tabular-nums tracking-tight">500+</p>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-snug">
                  {t('Aramco, TUV & SAP Certified Workers', 'كادر معتمد من أرامكو وTUV وSAP')}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5 lg:px-6">
              <div className="w-10 h-10 rounded-lg bg-[#E4F3F7] flex items-center justify-center shrink-0">
                <Building2 className="w-5 h-5 text-[#0E83A3]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-[#0E83A3] tabular-nums tracking-tight">
                  {displayServices.length}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-snug">
                  {t('Core Contracting & Scaffolding Divisions', 'أقسام مقاولات وسقالات متكاملة')}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5 lg:px-6">
              <div className="w-10 h-10 rounded-lg bg-[#E4F3F7] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#0E83A3]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-[#0E83A3] tabular-nums tracking-tight">Type 1–5</p>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-snug">
                  {t('Saudi Aramco & Sea Port Security Fencing', 'سياج أرامكو والموانئ البحرية الأمني')}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5 lg:ps-6">
              <div className="w-10 h-10 rounded-lg bg-[#E4F3F7] flex items-center justify-center shrink-0">
                <Award className="w-5 h-5 text-[#0E83A3]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-[#0E83A3] tabular-nums tracking-tight">ISO 9001</p>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-snug">
                  {t('Asharqia Chamber Fifth-Class Contractor', 'تصنيف الدرجة الخامسة · غرفة الشرقية')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PDF-ALIGNED DEEP MARINE TEAL: ABOUT OUR COMPANY & VISION */}
      <section className="relative overflow-hidden py-16 lg:py-24 bg-[#0A627A] text-white border-b border-white/10">
        <svg
          aria-hidden="true"
          viewBox="0 0 360 320"
          className="hidden lg:block absolute end-0 top-0 h-full w-auto opacity-15 pointer-events-none"
        >
          <polygon points="180,0 360,0 360,180" fill="#9EE0F2" />
          <polygon points="120,320 260,120 360,320" fill="#D6F4FC" />
          <polygon points="60,320 140,210 220,320" fill="#9EE0F2" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#D6F4FC] tracking-wide mb-2">
                  {t('Injaz Builders · CR 7031668077', 'إنجاز للمقاولات · الرقم الموحد 7031668077')}
                </p>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
                  <span className="text-[#D6F4FC]">{t('ABOUT OUR ', 'نبذة عن ')}</span>
                  <span className="text-white">{t('COMPANY', 'شركتنا')}</span>
                </h2>
              </div>

              <p className="text-base text-slate-100/90 leading-relaxed">
                {t(
                  'Injaz Builders holds a diverse portfolio of completed and ongoing projects spanning iconic structures, Royal Commission corridors, petrochemical plants, perimeter security fencing, smart surveillance, and scaffolding. We prioritize quality engineering, workplace safety, sustainability, and on-time delivery.',
                  'تمتلك مؤسسة إنجاز المتفوقين سجلاً متنوعاً من المشاريع المنجزة والجارية التي تشمل المباني الحديثة وممرات الهيئة الملكية والمنشآت البتروكيماوية وأنظمة السياج الأمني وكاميرات المراقبة والسقالات، مع التزام راسخ بجودة الهندسة والسلامة والمواعيد.'
                )}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/15">
                <div>
                  <h3 className="text-sm font-bold text-[#D6F4FC] mb-1.5">
                    {t('Our Vision', 'رؤيتنا')}
                  </h3>
                  <p className="text-sm text-slate-200/85 leading-relaxed">
                    {t(
                      'To be a leading Construction Business House in Saudi Arabia recognized for engineering quality, safety, and client satisfaction.',
                      'أن نكون من أنجح مؤسسات المقاولات في المملكة عبر تطوير معايير الجودة الهندسية والسلامة وتحقيق رضا العملاء.'
                    )}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#D6F4FC] mb-1.5">
                    {t('Our Mission', 'رسالتنا')}
                  </h3>
                  <p className="text-sm text-slate-200/85 leading-relaxed">
                    {t(
                      'To serve as a single-point industrial service provider adopting modern technology with uncompromising safety for Men, Materials & Machinery.',
                      'العمل كمزود خدمات متكامل للقطاع الصناعي بتبني التقنيات الحديثة وأعلى معايير السلامة للأفراد والمعدات.'
                    )}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#084C60] bg-[#D6F4FC] hover:bg-[#CBEFF9] rounded transition-colors"
                >
                  <span>{t('Read Full Profile & Credentials', 'اقرأ الملف الكامل والاعتمادات')}</span>
                  <Arrow className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={COMPANY_INFO.crCertificatePdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-[#D6F4FC]" aria-hidden="true" />
                  <span>{t('View CR Certificate (7031668077)', 'عرض شهادة السجل التجاري')}</span>
                </a>
              </div>
            </div>

            {/* Circular Architectural Tower Frame echoing PDF Page 2 */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="p-3 rounded-full border border-[#D6F4FC]/45 bg-[#084C60]/50">
                <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-2 border-[#D6F4FC]/70 shadow-2xl">
                  <ResilientImage
                    src="/images/pdf_extracted/img_702_2074x1556.jpg"
                    alt={t('Modern commercial glass towers representing Injaz Builders construction standards', 'أبراج حديثة تعكس معايير البناء في إنجاز')}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2B. PDF PAGE 21: 9 CORE ACTIVITIES STRIP */}
      <section className="py-14 bg-[#084C60] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#D6F4FC] mb-1.5">
                {t('Licensed Scope · Company Profile', 'النطاق المرخص · الملف التعريفي')}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                <span className="text-[#D6F4FC]">{t('CORE ', 'الأنشطة ')}</span>
                <span className="text-white">{t('ACTIVITIES', 'الأساسية')}</span>
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#D6F4FC] hover:text-white transition-colors"
            >
              <span>{t('Explore All Services & Hardware', 'استعرض كافة الخدمات والأنظمة')}</span>
              <Arrow className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
            {CORE_ACTIVITIES_LIST.map((act) => (
              <div
                key={act.num}
                className="flex items-start gap-3 py-3 border-b border-white/10"
              >
                <span className="text-xs font-bold text-[#D6F4FC] tabular-nums mt-0.5 shrink-0">
                  {act.num}
                </span>
                <span className="text-sm text-slate-100 leading-snug">
                  {t(act.en, act.ar)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MECHANISM / CAPABILITIES: MODERN 2 + 3 + 3 SPECIALIZED CONTRACTING SHOWCASE */}
      <section className="py-16 lg:py-24 bg-[#F2F9FB] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs font-semibold text-[#0E83A3] tracking-wide">
                {t('Specialized Contracting', 'المقاولات المتخصصة')}
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0E83A3] tracking-tight text-balance">
                {t(
                  'Integrated Contracting, Earth Work & Scaffolding Divisions',
                  'أقسام المقاولات المتخصصة والأعمال الترابية والسقالات'
                )}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {t(
                  'Eight turnkey engineering divisions engineered for Saudi Aramco, Royal Commission, petrochemical, and commercial developments.',
                  'ثمانية أقسام هندسية متكاملة تلبي متطلبات مشاريع أرامكو السعودية والهيئة الملكية والمنشآت الصناعية والتجارية.'
                )}
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0E83A3] hover:bg-[#0A6882] rounded-lg transition-colors whitespace-nowrap self-start md:self-auto shadow-sm"
            >
              <span>{t(`View All ${displayServices.length} Divisions`, `عرض جميع الأقسام (${displayServices.length})`)}</span>
              <Arrow className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Row 1: Two Flagship Full-Bleed Overlay Cards (Fencing & Scaffolding Services) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {featuredDivisions.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  to={`/services?division=${service.id}`}
                  className="group relative block h-[340px] sm:h-[380px] rounded-xl overflow-hidden bg-[#0A3642] shadow-[0_10px_30px_-14px_rgba(14,131,163,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E83A3]"
                >
                  <ResilientImage
                    src={service.image}
                    alt={t(service.title.en, service.title.ar)}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-black/30 pointer-events-none"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#084C60]/95 via-[#0A627A]/50 to-[#084C60]/18 transition-opacity duration-300 group-hover:from-[#084C60]/98"
                    aria-hidden="true"
                  />
                  <div className="relative h-full p-7 sm:p-8 flex flex-col justify-between text-white">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#D6F4FC]">
                      <span className="tabular-nums tracking-wide">
                        {t(`Division ${service.number}`, `القسم ${service.number}`)}
                      </span>
                      <span className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 group-hover:bg-white group-hover:text-[#0E83A3]">
                        <Arrow className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="space-y-3 max-w-xl">
                      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                        {t(service.title.en, service.title.ar)}
                      </h3>
                      <p className="text-sm text-slate-200/90 leading-relaxed line-clamp-2">
                        {t(service.shortDesc.en, service.shortDesc.ar)}
                      </p>
                      <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-[#D6F4FC]">
                        <span>{t('Inspect Specifications & Field Photos', 'استعراض المواصفات والصور الميدانية')}</span>
                        <span aria-hidden="true">→</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Rows 2 & 3: Balanced 3-Column Architectural Grid (All Remaining 6 Divisions incl. Trench & Earth Work) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {secondaryDivisions.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  to={`/services?division=${service.id}`}
                  className="group h-full flex flex-col bg-white rounded-xl overflow-hidden border border-slate-200/90 hover:border-[#0E83A3]/55 shadow-[0_2px_8px_-4px_rgba(14,131,163,0.06)] hover:shadow-[0_18px_36px_-18px_rgba(14,131,163,0.22)] hover:-translate-y-0.5 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[#0E83A3]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E83A3]">
                    <ResilientImage
                      src={service.image}
                      alt={t(service.title.en, service.title.ar)}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-black/30 pointer-events-none"
                      aria-hidden="true"
                    />
                    <div
                      className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#084C60]/75 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                    <span className="absolute bottom-3 start-4 text-xs font-semibold text-white/95 tabular-nums tracking-wide drop-shadow-sm">
                      {service.number}.
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-[#0E83A3] group-hover:text-[#0E83A3] transition-colors leading-snug">
                        {t(service.title.en, service.title.ar)}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
                        {t(service.shortDesc.en, service.shortDesc.ar)}
                      </p>
                      <ul className="mt-4 space-y-1.5">
                        {t(service.highlights.en, service.highlights.ar)
                          .slice(0, 2)
                          .map((h, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-slate-700 leading-snug">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#0E83A3] shrink-0 mt-0.5" aria-hidden="true" />
                              <span className="line-clamp-1">{h}</span>
                            </li>
                          ))}
                      </ul>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0E83A3]">
                      <span>{t('Inspect Specifications', 'استعراض المواصفات')}</span>
                      <Arrow className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden="true" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3B. RENTAL DIVISION: SKILLED MANPOWER, HEAVY EQUIPMENT & UTILITY VEHICLES */}
      <section
        id="rental-division"
        className="relative overflow-hidden py-16 lg:py-24 bg-[#0A627A] text-white border-b border-white/10"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 360 320"
          className="hidden lg:block absolute start-0 bottom-0 h-full w-auto opacity-10 pointer-events-none"
        >
          <polygon points="0,320 180,320 0,120" fill="#9EE0F2" />
          <polygon points="80,320 260,320 170,190" fill="#D6F4FC" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-3xl">
              <p className="text-xs font-semibold text-[#D6F4FC] tracking-wide">
                {t(
                  'Manpower Supply · Heavy Equipment · Utility Fleet',
                  'توريد القوى العاملة · المعدات الثقيلة · مركبات الخدمة'
                )}
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-balance">
                <span className="text-[#D6F4FC]">{t('RENTAL ', 'قسم ')}</span>
                <span className="text-white">{t('DIVISION', 'التأجير والمعدات')}</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed max-w-2xl">
                {t(
                  'We specialize in providing skilled and reliable manpower for rental services. Our rental division maintains a diverse pool of highly trained and experienced professionals across civil, mechanical, and electrical disciplines for construction and engineering projects—backed by a ready-to-deploy heavy equipment and utility vehicle fleet.',
                  'نتخصص في توفير كوادر بشرية ماهرة وموثوقة لخدمات التأجير، حيث يضم قسم التأجير لدينا نخبة متنوعة من الفنيين والمهندسين المدربين في التخصصات المدنية والميكانيكية والكهربائية لمختلف مشاريع الإنشاءات والهندسة، مدعومين بأسطول جاهز من المعدات الثقيلة ومركبات الخدمة.'
                )}
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#084C60] bg-[#D6F4FC] hover:bg-[#CBEFF9] rounded-lg transition-colors whitespace-nowrap self-start lg:self-auto shadow-sm"
            >
              <span>{t('Request Rental Proposal', 'اطلب عرض تأجير')}</span>
              <Arrow className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* 2-Column Content Split: Fleet Lists & Disciplines + Both Uploaded Crew Photos */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Heavy Equipment + Utility Vehicles + 3 Disciplines */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col gap-5"
            >
              <div className="flex-1 bg-white/[0.04] border border-white/15 rounded-xl p-6 sm:p-7 space-y-6">
                {/* Heavy Equipment */}
                <div>
                  <div className="flex items-center gap-2.5 pb-3 border-b border-white/15">
                    <Truck className="w-5 h-5 text-[#D6F4FC] shrink-0" aria-hidden="true" />
                    <h3 className="text-base font-bold text-white tracking-wide">
                      {t('Heavy Equipment', 'المعدات الثقيلة')}
                    </h3>
                  </div>
                  <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                    {RENTAL_HEAVY_EQUIPMENT_LIST.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-slate-100/90 leading-snug">
                        <CheckCircle2 className="w-4 h-4 text-[#D6F4FC] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{t(item.en, item.ar)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Utility Vehicles */}
                <div className="pt-2">
                  <div className="flex items-center gap-2.5 pb-3 border-b border-white/15">
                    <Wrench className="w-5 h-5 text-[#D6F4FC] shrink-0" aria-hidden="true" />
                    <h3 className="text-base font-bold text-white tracking-wide">
                      {t('Utility Vehicles', 'مركبات الخدمة والمعدات المساندة')}
                    </h3>
                  </div>
                  <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-x-5 gap-y-2.5">
                    {RENTAL_UTILITY_VEHICLES_LIST.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-slate-100/90 leading-snug">
                        <CheckCircle2 className="w-4 h-4 text-[#D6F4FC] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{t(item.en, item.ar)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 3 Manpower Disciplines Summary Bar */}
              <div className="grid grid-cols-3 divide-x rtl:divide-x-reverse divide-white/15 bg-[#084C60]/65 border border-white/10 rounded-xl py-4 px-2">
                {[
                  { num: '01', en: 'Civil', ar: 'مدني', subEn: 'Crews & Foremen', subAr: 'فرق ومشرفون' },
                  { num: '02', en: 'Mechanical', ar: 'ميكانيكا', subEn: 'Piping & Rigging', subAr: 'أنابيب ورفع' },
                  { num: '03', en: 'Electrical', ar: 'كهرباء', subEn: 'Techs & Cable', subAr: 'فنيون وكابلات' },
                ].map((disc) => (
                  <div key={disc.num} className="px-3 sm:px-5">
                    <span className="text-[11px] font-semibold text-[#D6F4FC] tabular-nums">{disc.num}.</span>
                    <p className="text-sm sm:text-base font-bold text-white mt-0.5">
                      {t(disc.en, disc.ar)}
                    </p>
                    <p className="text-[11px] sm:text-xs text-slate-300/80">
                      {t(disc.subEn, disc.subAr)}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Column: Both Uploaded Workforce Crew Photos */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col gap-5"
            >
              {RENTAL_CREW_PHOTOS.map((photo, idx) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setRentalZoomPhoto(photo)}
                  className={`group relative w-full rounded-xl overflow-hidden border border-white/15 bg-[#084C60] text-start shadow-[0_14px_34px_-16px_rgba(0,0,0,0.45)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D6F4FC] ${
                    idx === 0 ? 'flex-1 min-h-[250px] sm:min-h-[280px]' : 'h-[210px] sm:h-[235px]'
                  }`}
                >
                  <ResilientImage
                    src={photo.src}
                    alt={t(photo.title.en, photo.title.ar)}
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-black/30 pointer-events-none"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#084C60]/90 via-[#084C60]/30 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <span
                    className="absolute top-3.5 end-3.5 w-9 h-9 rounded-full bg-[#084C60]/70 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:bg-white group-hover:text-[#0E83A3] transition-all"
                    aria-hidden="true"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                      {t(photo.title.en, photo.title.ar)}
                    </h3>
                    <p className="text-xs text-slate-200/85 mt-0.5 line-clamp-1">
                      {t(photo.caption.en, photo.caption.ar)}
                    </p>
                  </div>
                </button>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. PROOF / EVIDENCE: INTERACTIVE PROJECTS PORTFOLIO */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#0E83A3] tracking-wide mb-2">
                {t('Executed Portfolio', 'سجل المشاريع المنفذة')}
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0E83A3] tracking-tight">
                {t('Featured Projects Across Saudi Arabia', 'أبرز مشاريعنا في المملكة')}
              </h2>
            </div>

            {/* Interactive Segmented Filter Controls */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto">
              {[
                { key: 'all' as const, en: 'All Projects', ar: 'الكل' },
                { key: 'civil' as const, en: 'Civil', ar: 'مدني' },
                { key: 'fencing' as const, en: 'Fencing', ar: 'سياج' },
                { key: 'mechanical' as const, en: 'Mechanical', ar: 'ميكانيكا' },
                { key: 'earthwork' as const, en: 'Earthwork', ar: 'ترابية' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveCategory(tab.key)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    activeCategory === tab.key
                      ? 'bg-white text-[#0E83A3] shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-[#0E83A3]'
                  }`}
                >
                  {t(tab.en, tab.ar)}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                className="group text-start bg-[#F2F9FB] hover:bg-white border border-slate-200 hover:border-[#0E83A3]/55 rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-18px_rgba(14,131,163,0.2)] flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0E83A3]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <ResilientImage
                    src={project.image}
                    alt={t(project.title.en, project.title.ar)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between w-full">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                      <span className="font-medium text-[#0E83A3]">
                        {t(project.categoryLabel.en, project.categoryLabel.ar)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{t(project.location.en, project.location.ar)}</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#0E83A3] group-hover:text-[#0E83A3] transition-colors">
                      {t(project.title.en, project.title.ar)}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 line-clamp-2">
                      {t(project.summary.en, project.summary.ar)}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="truncate max-w-[75%]">{t(project.client.en, project.client.ar)}</span>
                    <span className="font-semibold text-[#0E83A3] shrink-0">
                      {t('Details', 'التفاصيل')}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-200">
            <p className="text-sm text-slate-600">
              {t(
                'Browse field photography across fencing, rebar channels, asphalt paving, and steel erection.',
                'تصفح صور الأعمال الميدانية من السياج الأمني والقنوات الخرسانية وأعمال السفلتة والهياكل الحديدية.'
              )}
            </p>
            <div className="flex items-center gap-3">
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#0E83A3] bg-white border border-slate-300 hover:border-[#0E83A3] rounded transition-colors"
              >
                <span>{t(`Site Gallery (${totalGalleryCount})`, `معرض الصور (${totalGalleryCount})`)}</span>
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0E83A3] hover:bg-[#0A6882] rounded-lg transition-colors"
              >
                <span>{t('All Projects', 'كافة المشاريع')}</span>
                <Arrow className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CLIENTS & GIGA-PROJECT PARTNERS */}
      <section className="py-16 lg:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#0E83A3] tracking-wide mb-2">
                {t('Trusted By Industry Leaders', 'شركاء النجاح في المملكة')}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0E83A3]">
                {t('Major Clients & Kingdom Vision 2030 Projects', 'أبرز العملاء ومشاريع رؤية السعودية 2030')}
              </h2>
            </div>
            <Link
              to="/clients"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E83A3] hover:text-[#0E83A3] transition-colors whitespace-nowrap"
            >
              <span>{t('View All 25+ Clients & EPC Track Record', 'عرض جميع العملاء وسجل المقاولات')}</span>
              <Arrow className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {featuredClients.map((client) => (
              <div
                key={client.id}
                className="bg-white border border-slate-200 rounded-md p-4 h-24 flex items-center justify-center hover:border-[#0E83A3]/60 hover:shadow-sm transition-all"
              >
                <ResilientImage
                  isLogo
                  src={client.logo}
                  alt={t(client.name.en, client.name.ar)}
                  fallbackTitle={t(client.name.en, client.name.ar)}
                  className="max-h-12 max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5B. OFFICIAL CR, VAT, NATIONAL ADDRESS & IBAN DOSSIER */}
      <CredentialsSection />

      {/* 6. PDF PAGE 32 INSPIRED: CONVERSION CTA SECTION */}
      <section className="py-16 lg:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-[#0A627A] text-white rounded-lg p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <svg
              aria-hidden="true"
              viewBox="0 0 260 180"
              className="hidden lg:block absolute end-0 bottom-0 h-full w-auto opacity-15 pointer-events-none"
            >
              <polygon points="100,180 200,20 260,180" fill="#D6F4FC" />
              <polygon points="20,180 90,85 160,180" fill="#9EE0F2" />
            </svg>
            <div className="relative z-10 max-w-2xl space-y-3">
              <p className="text-xs font-semibold text-[#D6F4FC]">
                {t('Direct Engineering Desk · Al Jubail', 'مكتب الهندسة والتسعير · الجبيل')}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold">
                <span className="text-[#D6F4FC]">{t('PLANNING A ', 'هل تخططون ')}</span>
                <span className="text-white">
                  {t(
                    'Civil, Security Fencing, or Industrial Package?',
                    'لمشروع مدني أو سياج أمني أو أعمال صناعية؟'
                  )}
                </span>
              </h2>
              <p className="text-base text-slate-200/90">
                {t(
                  'Connect directly with our estimation team in Al Jubail for BOQ pricing, manpower mobilization, scaffolding, or site surveys.',
                  'تواصلوا مباشرة مع فريق الهندسة والتسعير لدينا في الجبيل لدراسة الكميات أو توفير الكوادر المعتمدة أو السقالات أو المعاينة الميدانية.'
                )}
              </p>
            </div>
            <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#084C60] bg-[#D6F4FC] hover:bg-[#CBEFF9] rounded transition-colors"
              >
                <span>{t('Contact Estimation Team', 'تواصل مع فريق التسعير')}</span>
                <Arrow className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/career"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded transition-colors"
              >
                <span>{t('Careers & Manpower', 'الوظائف والتوظيف')}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      {/* Quick Lightbox for Rental Division Crew Photos */}
      {rentalZoomPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#084C60]/92 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setRentalZoomPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#0E83A3] border border-white/15 rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 text-white">
              <span className="text-xs font-semibold text-[#D6F4FC]">
                {t('Rental Division · Field Workforce', 'قسم التأجير · الكوادر الميدانية')}
              </span>
              <button
                type="button"
                onClick={() => setRentalZoomPhoto(null)}
                aria-label={t('Close', 'إغلاق')}
                className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-white/20 text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#084C60] flex items-center justify-center p-2">
              <ResilientImage
                src={rentalZoomPhoto.src}
                alt={t(rentalZoomPhoto.title.en, rentalZoomPhoto.title.ar)}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
            <div className="px-6 py-4 text-white border-t border-white/10">
              <h3 className="text-base sm:text-lg font-bold">
                {t(rentalZoomPhoto.title.en, rentalZoomPhoto.title.ar)}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                {t(rentalZoomPhoto.caption.en, rentalZoomPhoto.caption.ar)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
