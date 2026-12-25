import React from 'react';
import {
  Target,
  Compass,
  TrendingUp,
  Cpu,
  Users,
  Leaf,
  MapPin,
  ShieldCheck,
  FileDown,
  ExternalLink,
  ArrowDown,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';
import { COMPANY_INFO } from '../data/translations';
import {
  BUSINESS_PLAN_PILLARS,
  MARKETING_STRATEGY_ITEMS,
} from '../data/companyData';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';
import { CredentialsSection } from '../components/CredentialsSection';

export const AboutPage: React.FC = () => {
  const { t } = useLanguage();
  const { settings, navItems } = useCms();
  const navMeta = navItems.find((n) => n.path === '/about');

  const goals = [
    {
      num: '01',
      title: { en: 'Excellence in Delivery', ar: 'التميز في التنفيذ' },
      desc: {
        en: 'Complete every project on time, within budget, and to the highest engineering standards while continuously improving our methods and efficiency.',
        ar: 'إنجاز كل مشروع في وقته المحدد وضمن الميزانية المعتمدة وبأعلى المعايير الهندسية مع التطوير المستمر لأساليب العمل.',
      },
    },
    {
      num: '02',
      title: { en: 'Client Satisfaction', ar: 'رضا العملاء' },
      desc: {
        en: 'Build strong, lasting relationships through trust, transparency, and reliable execution, ensuring every client requirement is understood and met.',
        ar: 'بناء علاقات طويلة الأمد قائمة على الثقة والشفافية والموثوقية وضمان تلبية كافة متطلبات العميل.',
      },
    },
    {
      num: '03',
      title: { en: 'Sustainable Growth', ar: 'النمو المستدام' },
      desc: {
        en: 'Expand our capabilities while promoting site safety, smart innovation, and environmental responsibility across the Kingdom.',
        ar: 'توسيع قدراتنا التشغيلية مع تعزيز السلامة المهنية والابتكار والمسؤولية البيئية في جميع أنحاء المملكة.',
      },
    },
  ];

  const roadmap = [
    {
      icon: TrendingUp,
      title: { en: 'Service Expansion', ar: 'توسيع نطاق الخدمات' },
      desc: {
        en: 'Broader multi-discipline industrial contracting & turnkey security packages.',
        ar: 'توسيع باقات المقاولات الصناعية وأنظمة الأمان المتكاملة.',
      },
    },
    {
      icon: Cpu,
      title: { en: 'Technology Integration', ar: 'دمج التقنيات الحديثة' },
      desc: {
        en: 'AI-assisted site surveillance, cloud progress tracking, and modern equipment.',
        ar: 'أنظمة مراقبة ذكية، وتتبع التقدم سحابياً، وأحدث المعدات.',
      },
    },
    {
      icon: Users,
      title: { en: 'Workforce Development', ar: 'تطوير القوى العاملة' },
      desc: {
        en: 'Continuous Aramco, TUV, and safety certification across 500+ personnel.',
        ar: 'تأهيل مستمر واعتمادات أرامكو وTUV والسلامة لأكثر من 500 موظف.',
      },
    },
    {
      icon: Leaf,
      title: { en: 'Sustainability Commitment', ar: 'الالتزام بالاستدامة' },
      desc: {
        en: 'Eco-conscious excavation, waste control, and energy-efficient MEP systems.',
        ar: 'ممارسات بناء صديقة للبيئة وأنظمة كهروميكانيكية موفرة للطاقة.',
      },
    },
    {
      icon: MapPin,
      title: { en: 'Geographic Growth', ar: 'التوسع الجغرافي' },
      desc: {
        en: 'Serving Eastern Province, Yanbu, Riyadh, and Vision 2030 Giga-Projects.',
        ar: 'تغطية المنطقة الشرقية وينبع والرياض ومشاريع رؤية 2030 الكبرى.',
      },
    },
  ];

  return (
    <div>
      <PageHero
        title={t(
          navMeta?.pageTitleEn || 'About Injaz Builders',
          navMeta?.pageTitleAr || 'من نحن — إنجاز للمقاولات'
        )}
        subtitle={t(
          navMeta?.pageSubtitleEn ||
            'Achievement of Excellence Foundation for General Contracting — combining technical expertise, certified manpower, and strict safety standards across Saudi Arabia.',
          navMeta?.pageSubtitleAr ||
            'مؤسسة إنجاز المتفوقين للمقاولات العامة — نجمع بين الخبرة الفنية والكوادر المعتمدة وأعلى معايير السلامة في المملكة العربية السعودية.'
        )}
        breadcrumb={t(navMeta?.en || 'About Us', navMeta?.ar || 'من نحن')}
        image="/images/pdf_extracted/img_729_2818x1879.jpg"
      />

      {/* PDF Page 2 Inspired: Deep Marine Teal "ABOUT OUR COMPANY" with Circular Tower Visual & Ministry of Commerce CR Card */}
      <section className="relative overflow-hidden bg-[#0A627A] text-white py-16 lg:py-24 border-b border-white/10">
        {/* Subtle Geometric Chevron/Triangle Accent from Company Profile PDF */}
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
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#D6F4FC] mb-2">
                  {t('Company Profile · Al Jubail, KSA', 'الملف التعريفي للمؤسسة · الجبيل، السعودية')}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
                  <span className="text-[#D6F4FC]">{t('ABOUT OUR ', 'نبذة عن ')}</span>
                  <span className="text-white">{t('COMPANY', 'شركتنا')}</span>
                </h2>
              </div>

              <p className="text-base text-slate-100/90 leading-relaxed">
                {t(
                  'Injaz Builders is a trusted Saudi construction contracting company dedicated to delivering world-class infrastructure, civil works, perimeter security fencing, smart camera solutions, scaffolding, and MEP packages. With a strong track record across Royal Commission, Saudi Aramco, SABIC, and Yanbu petrochemical corridors, we combine experienced engineering supervision with modern machinery.',
                  'تُعد إنجاز للمقاولات (مؤسسة إنجاز المتفوقين للمقاولات العامة) شركة مقاولات سعودية موثوقة متخصصة في مشاريع البنية التحتية والأعمال المدنية والسياج الأمني وكاميرات المراقبة والسقالات والأعمال الكهروميكانيكية، بسجل حافل في مشاريع الهيئة الملكية وأرامكو وسابك والجبيل وينبع.'
                )}
              </p>

              <p className="text-sm sm:text-base text-slate-200/85 leading-relaxed">
                {t(
                  'Guided by our philosophy — "Customer satisfaction through delivery of quality services" — every project is executed with strict adherence to international safety regulations, cost efficiency, and scheduled handover.',
                  'انطلاقاً من مبدئنا "رضا العميل من خلال تقديم خدمات عالية الجودة"، ننفذ كل مشروع بالتزام تام بلوائح السلامة الدولية والكفاءة الاقتصادية والتسليم في الموعد.'
                )}
              </p>

              {/* Leadership & Registration Summary */}
              <div className="pt-5 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <p className="text-xs text-[#D6F4FC]">{t('Chief Executive Officer', 'الرئيس التنفيذي')}</p>
                  <p className="text-base font-bold text-white mt-0.5">
                    {t(settings.ceoEn, settings.ceoAr)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#D6F4FC]">{t('Unified CR Number', 'الرقم الوطني الموحد')}</p>
                  <p className="text-base font-bold text-white mt-0.5 tabular-nums" dir="ltr">
                    {COMPANY_INFO.unifiedNumber}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#D6F4FC]">{t('Chamber Classification', 'تصنيف الغرفة')}</p>
                  <p className="text-base font-bold text-white mt-0.5">
                    {t('Fifth Class · #391083', 'الدرجة الخامسة · #391083')}
                  </p>
                </div>
              </div>

              {/* Direct Ministry of Commerce CR Quick-Card inside About Us */}
              <div className="bg-[#084C60]/80 border border-white/15 rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-6 h-6 text-[#D6F4FC] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-white">
                      {t('Verified Ministry of Commerce CR (Active)', 'شهادة السجل التجاري من وزارة التجارة (سجل نشط)')}
                    </p>
                    <p className="text-xs text-slate-300 mt-0.5 tabular-nums" dir="ltr">
                      ID: {COMPANY_INFO.unifiedNumber} · Issued: {COMPANY_INFO.crIssueDate} · CR: {COMPANY_INFO.crNumber}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <a
                    href={COMPANY_INFO.crCertificatePdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#084C60] bg-[#D6F4FC] hover:bg-[#CBEFF9] rounded transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t('View CR PDF', 'عرض السجل PDF')}</span>
                  </a>
                  <a
                    href="#compliance-dossier"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded transition-colors whitespace-nowrap"
                  >
                    <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t('Full Dossier', 'كامل الوثائق')}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Circular-Framed Tower Photography (Matching PDF Page 2 Aesthetic) */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center gap-6">
              <div className="relative p-3 rounded-full border border-[#D6F4FC]/45 bg-[#084C60]/50">
                <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-2 border-[#D6F4FC]/70 shadow-2xl">
                  <ResilientImage
                    src="/images/pdf_extracted/img_702_2074x1556.jpg"
                    alt={t('Modern high-rise towers reflecting Injaz Builders engineering standards', 'أبراج حديثة تعكس معايير الهندسة في إنجاز للمقاولات')}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <a
                href={COMPANY_INFO.profilePdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded transition-colors"
              >
                <FileDown className="w-4 h-4 text-[#D6F4FC]" aria-hidden="true" />
                <span>{t('Download Official Company Profile (32-Page PDF)', 'تحميل الملف التعريفي الرسمي (32 صفحة PDF)')}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PDF Page 3 Inspired: Night Cityscape Banner + Split Deep Teal Vision & Mission */}
      <section className="relative bg-[#084C60] text-white overflow-hidden">
        <div className="relative h-52 sm:h-64 w-full overflow-hidden">
          <ResilientImage
            src="/images/pdf_extracted/img_158_3000x1688.jpg"
            alt={t('Night city skyline representing Vision and Mission', 'أفق المدينة ليلاً — الرؤية والرسالة')}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-black/30 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#084C60]/45 via-[#084C60]/60 to-[#0A627A]"
            aria-hidden="true"
          />
          <div className="absolute inset-0 flex items-center justify-center px-4 text-center">
            <div>
              <p className="text-xs font-semibold text-[#D6F4FC] mb-1.5">
                {t('Direction & Purpose', 'التوجه والأهداف')}
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
                <span className="text-[#D6F4FC]">{t('OUR VISION ', 'رؤيتنا ')}</span>
                <span className="text-white">{t('& MISSION', 'ورسالتنا')}</span>
              </h2>
            </div>
          </div>
        </div>

        <div className="bg-[#0E83A3] py-14 lg:py-16 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-0 md:divide-x rtl:md:divide-x-reverse md:divide-white/15">
              <div className="md:pe-10 space-y-4">
                <div className="flex items-center gap-3">
                  <Compass className="w-6 h-6 text-[#D6F4FC]" aria-hidden="true" />
                  <h3 className="text-2xl font-bold text-[#D6F4FC]">
                    {t('Our Vision', 'رؤيتنا')}
                  </h3>
                </div>
                <p className="text-slate-100/90 leading-relaxed text-sm sm:text-base">
                  {t(
                    'To provide quality, efficient, effective, and competitive services across industries throughout the Kingdom of Saudi Arabia — building upon our engineering philosophy to adapt safety and quality standards to complex projects and become a leading Construction Business House in the Kingdom.',
                    'تقديم خدمات عالية الجودة والكفاءة والتنافسية لمختلف القطاعات في المملكة العربية السعودية، والارتقاء بمعايير الهندسة والسلامة لمواكبة تعقيد المشاريع الحديثة لنكون من أنجح مؤسسات المقاولات في المملكة.'
                  )}
                </p>
              </div>

              <div className="md:ps-10 space-y-4">
                <div className="flex items-center gap-3">
                  <Target className="w-6 h-6 text-[#D6F4FC]" aria-hidden="true" />
                  <h3 className="text-2xl font-bold text-[#D6F4FC]">
                    {t('Our Mission', 'رسالتنا')}
                  </h3>
                </div>
                <p className="text-slate-100/90 leading-relaxed text-sm sm:text-base">
                  {t(
                    'To serve as a comprehensive single-point service provider for the industrial, commercial, and residential sectors — delivering tailored construction, fencing, scaffolding, and surveillance projects powered by high-grade technology and uncompromised safety for Men, Materials, and Machinery.',
                    'أن نكون مزود خدمات متكامل وشامل للقطاع الصناعي والتجاري والسكني، من خلال تنفيذ المشاريع الفريدة وتبني أحدث التقنيات مع إعطاء الأولوية القصوى لسلامة الأفراد والمواد والمعدات.'
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PDF Page 4 Inspired: Our Goals (Left Dusk Skyline Panel + Right Clean 3 Goals) */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 relative rounded-lg overflow-hidden min-h-[300px] bg-[#0E83A3]">
              <ResilientImage
                src="/images/pdf_extracted/img_657_1771x1181.jpg"
                alt={t('Dusk skyline representing Injaz Builders strategic goals', 'أفق عمراني عند الغروب يمثل أهداف إنجاز')}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-black/30 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#084C60]/92 via-[#0A627A]/55 to-[#084C60]/25"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white space-y-2">
                <p className="text-xs font-semibold text-[#D6F4FC]">
                  {t('Strategic Objectives', 'أهدافنا الاستراتيجية')}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold">
                  <span className="text-[#D6F4FC]">{t('OUR ', 'ركائز ')}</span>
                  <span className="text-white">{t('GOALS', 'الأداء')}</span>
                </h2>
                <p className="text-sm text-slate-200/90 leading-relaxed">
                  {t(
                    'Three enduring pillars guiding every engineering, procurement, and site-execution decision.',
                    'ثلاث ركائز راسخة توجه جميع قراراتنا الهندسية والتنفيذية في كل مشروع.'
                  )}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              {goals.map((g) => (
                <div
                  key={g.num}
                  className="bg-[#F2F9FB] border border-slate-200 rounded-lg p-6 sm:p-7 flex items-start gap-5"
                >
                  <span className="text-2xl font-bold text-[#0E83A3] tabular-nums shrink-0 leading-none pt-0.5">
                    {g.num}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-bold text-[#0E83A3]">
                      {t(g.title.en, g.title.ar)}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {t(g.desc.en, g.desc.ar)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PDF Pages 5 & 6 Inspired: Business Plan (4 Pillars) & Marketing Strategy */}
      <section className="py-16 lg:py-20 bg-[#F2F9FB] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Business Plan */}
          <div>
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-semibold text-[#0E83A3] mb-2">
                {t('Company Profile Framework', 'إطار خطة العمل')}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0E83A3]">
                {t('Business Plan Pillars', 'ركائز خطة العمل الاستراتيجية')}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {BUSINESS_PLAN_PILLARS.map((item) => (
                <div
                  key={item.num}
                  className="bg-white border border-slate-200 rounded-lg p-6 space-y-3"
                >
                  <span className="text-xs font-bold text-[#0E83A3] tabular-nums">
                    {item.num}
                  </span>
                  <h3 className="text-base font-bold text-[#0E83A3]">
                    {t(item.title.en, item.title.ar)}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {t(item.desc.en, item.desc.ar)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Marketing Strategy */}
          <div className="bg-[#0A627A] text-white rounded-lg p-7 sm:p-10 relative overflow-hidden">
            <svg
              aria-hidden="true"
              viewBox="0 0 240 160"
              className="hidden md:block absolute end-0 bottom-0 h-full w-auto opacity-12 pointer-events-none"
            >
              <polygon points="100,160 190,20 240,160" fill="#D6F4FC" />
              <polygon points="20,160 80,75 140,160" fill="#9EE0F2" />
            </svg>
            <div className="relative z-10">
              <div className="max-w-2xl mb-8">
                <p className="text-xs font-semibold text-[#D6F4FC] mb-1.5">
                  {t('Market Alignment', 'الاستراتيجية التسويقية')}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold">
                  <span className="text-[#D6F4FC]">{t('MARKETING ', 'استراتيجية ')}</span>
                  <span className="text-white">{t('STRATEGY', 'السوق والعملاء')}</span>
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {MARKETING_STRATEGY_ITEMS.map((item) => (
                  <div
                    key={item.num}
                    className="border-t border-white/20 pt-4 space-y-2"
                  >
                    <span className="text-xs font-bold text-[#D6F4FC] tabular-nums">
                      {item.num}
                    </span>
                    <h3 className="text-base font-bold text-white">
                      {t(item.title.en, item.title.ar)}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-200/85 leading-relaxed">
                      {t(item.desc.en, item.desc.ar)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Future Roadmap */}
          <div className="pt-4">
            <h3 className="text-xl font-bold text-[#0E83A3] mb-6">
              {t('Future Growth Roadmap', 'خارطة طريق التوسع المستقبلي')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {roadmap.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="bg-white border border-slate-200 rounded-lg p-5 space-y-2.5"
                  >
                    <Icon className="w-5 h-5 text-[#0E83A3]" aria-hidden="true" />
                    <h4 className="text-sm font-bold text-[#0E83A3]">
                      {t(item.title.en, item.title.ar)}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {t(item.desc.en, item.desc.ar)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Complete Official CR (7031668077), Chamber, ZATCA VAT, National Address & SNB IBAN Credentials */}
      <CredentialsSection />
    </div>
  );
};
