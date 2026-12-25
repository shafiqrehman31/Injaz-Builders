import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Truck,
  Utensils,
  Users,
  Layers,
  ShieldCheck,
  Maximize2,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';
import {
  MANPOWER_CATEGORIES,
  HEAVY_EQUIPMENT_FLEET,
  SCAFFOLDING_HIGHLIGHTS,
  CORE_ACTIVITIES_LIST,
  ATTACHED_FIELD_GALLERY_ITEMS,
  ATTACHED_SCAFFOLDING_GALLERY_ITEMS,
  mergeDisplayServices,
  GalleryPhoto,
} from '../data/companyData';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';
import { MEDIA_ASSETS } from '../data/mediaAssets';

export const ServicesPage: React.FC = () => {
  const { dir, t } = useLanguage();
  const { services, navItems } = useCms();
  const displayServices = useMemo(() => mergeDisplayServices(services), [services]);
  const navMeta = navItems.find((n) => n.path === '/services');
  const [searchParams, setSearchParams] = useSearchParams();
  const initialDiv = searchParams.get('division') || displayServices[0]?.id || '';
  const [activeDivisionId, setActiveDivisionId] = useState<string>(initialDiv);
  const [activeManpowerId, setActiveManpowerId] = useState<string>('all');
  const [zoomPhoto, setZoomPhoto] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    const param = searchParams.get('division');
    if (param && displayServices.some((d) => d.id === param)) {
      setActiveDivisionId(param);
    }
  }, [searchParams, displayServices]);

  const activeDivision =
    displayServices.find((s) => s.id === activeDivisionId) || displayServices[0];

  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const selectDivision = (id: string) => {
    setActiveDivisionId(id);
    setSearchParams({ division: id });
  };

  const filteredManpower =
    activeManpowerId === 'all'
      ? MANPOWER_CATEGORIES
      : MANPOWER_CATEGORIES.filter((m) => m.id === activeManpowerId);

  const attachedFencing = ATTACHED_FIELD_GALLERY_ITEMS.filter(
    (item) => item.category === 'fencing'
  );
  const attachedSecurity = ATTACHED_FIELD_GALLERY_ITEMS.filter(
    (item) => item.category === 'security'
  );

  return (
    <div>
      <PageHero
        title={t(
          navMeta?.pageTitleEn || 'Our Contracting Services',
          navMeta?.pageTitleAr || 'خدمات المقاولات والحلول المتكاملة'
        )}
        subtitle={t(
          navMeta?.pageSubtitleEn ||
            'Eight specialized divisions delivering Saudi Aramco-compliant fencing, smart surveillance, certified scaffolding, MEP & steel works, trenching, earthwork, asphalt paving, and manpower.',
          navMeta?.pageSubtitleAr ||
            'ثمانية أقسام متخصصة تشمل السياج الأمني بمواصفات أرامكو، أنظمة المراقبة الذكية، السقالات المعتمدة، الأعمال الميكانيكية والحديد، الحفر، الأعمال الترابية والسفلتة، الأعمال المدنية، وتوريد الكوادر.'
        )}
        breadcrumb={t(navMeta?.en || 'Services', navMeta?.ar || 'الخدمات')}
        image={MEDIA_ASSETS.steelStructure}
      />

      {/* Interactive Division Explorer */}
      <section className="py-14 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-semibold text-[#1D4E9E] tracking-wide mb-2">
              {t('Technical Divisions', 'الأقسام الفنية')}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#001830]">
              {t('Select a Division to Inspect Scope', 'اختر القسم لاستعراض نطاق العمل')}
            </h2>
          </div>

          {/* Division Tabs */}
          <div className="flex flex-wrap gap-2 pb-8 border-b border-slate-200">
            {displayServices.map((div) => (
              <button
                key={div.id}
                type="button"
                onClick={() => selectDivision(div.id)}
                className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                  activeDivision.id === div.id
                    ? 'bg-[#001830] text-white border-[#001830] font-semibold'
                    : 'bg-[#F6F8FC] text-slate-700 border-slate-200 hover:border-[#1D4E9E] hover:text-[#001830]'
                }`}
              >
                {div.number}. {t(div.title.en, div.title.ar)}
              </button>
            ))}
          </div>

          {/* Active Division Detail Panel */}
          {activeDivision && (
            <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <span className="text-xs font-bold text-[#1D4E9E] tabular-nums">
                    {t(`Division ${activeDivision.number}`, `القسم ${activeDivision.number}`)}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#001830] mt-1">
                    {t(activeDivision.title.en, activeDivision.title.ar)}
                  </h3>
                  {activeDivision.standards && (
                    <p className="text-xs font-medium text-[#1D4E9E] mt-2">
                      {t(activeDivision.standards.en, activeDivision.standards.ar)}
                    </p>
                  )}
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  {t(activeDivision.fullDesc.en, activeDivision.fullDesc.ar)}
                </p>

                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-[#001830]">
                    {t('Key Capabilities & Deliverables', 'المهام والمخرجات الرئيسية')}
                  </h4>
                  <ul className="space-y-2.5">
                    {t(activeDivision.highlights.en, activeDivision.highlights.ar).map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#1D4E9E] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#001830] hover:bg-[#0A2A4D] rounded transition-colors"
                  >
                    <span>{t('Request Technical Quote for This Division', 'طلب عرض سعر لهذا القسم')}</span>
                    <Arrow className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Active Division Photo Grid */}
              <div className="lg:col-span-6 space-y-4">
                <div className="aspect-[16/10] w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                  <ResilientImage
                    src={activeDivision.image}
                    alt={t(activeDivision.title.en, activeDivision.title.ar)}
                    className="w-full h-full object-cover"
                  />
                </div>
                {activeDivision.gallery.length > 1 && (
                  <div className="grid grid-cols-3 gap-3">
                    {activeDivision.gallery.slice(1, 4).map((img, i) => (
                      <div
                        key={i}
                        className="aspect-[4/3] rounded-md overflow-hidden border border-slate-200 bg-slate-100"
                      >
                        <ResilientImage
                          src={img}
                          alt={`${t(activeDivision.title.en, activeDivision.title.ar)} ${i + 2}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Field Fencing & Smart Security Hardware Showcase (All 11 Newly Attached Photos) */}
      <section className="py-16 lg:py-20 bg-[#F6F8FC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1D4E9E]">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>{t('Latest Field Deployments & Approved Hardware', 'أحدث الأعمال الميدانية والأنظمة المعتمدة')}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#001830]">
                {t('Perimeter Fencing & Smart Security Systems', 'السياج المحيطي وأنظمة المراقبة والدخول الذكية')}
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4E9E] hover:text-[#001830] whitespace-nowrap"
            >
              <span>{t('Open Full Site Gallery', 'فتح معرض الصور الكامل')}</span>
              <Arrow className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* 3 Fencing Field Photos */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-[#001830] border-b border-slate-200 pb-2">
              {t('Field Perimeter Fencing Installations', 'مشاريع تركيب السياج الأمني والمحيطي')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {attachedFencing.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setZoomPhoto(photo)}
                  className="group text-start bg-white border border-slate-200 hover:border-[#1D4E9E] rounded-lg overflow-hidden transition-colors flex flex-col cursor-pointer"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <ResilientImage
                      src={photo.src}
                      alt={t(photo.title.en, photo.title.ar)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity w-9 h-9 rounded-full bg-white/95 text-[#001830] flex items-center justify-center shadow">
                        <Maximize2 className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                  <div className="p-4 space-y-1">
                    <h4 className="text-sm font-bold text-[#001830] group-hover:text-[#1D4E9E] transition-colors">
                      {t(photo.title.en, photo.title.ar)}
                    </h4>
                    <p className="text-xs text-slate-600 line-clamp-2">
                      {t(photo.caption.en, photo.caption.ar)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 8 Security / Access / Alarm Hardware Photos */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-[#001830] border-b border-slate-200 pb-2">
              {t('Hikvision, ZKTeco BioTime 9.5 & EZVIZ Security Hardware', 'منظومات Hikvision وZKTeco BioTime 9.5 وEZVIZ الأمنية')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {attachedSecurity.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setZoomPhoto(photo)}
                  className="group text-start bg-white border border-slate-200 hover:border-[#1D4E9E] rounded-lg overflow-hidden transition-colors flex flex-col cursor-pointer"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <ResilientImage
                      src={photo.src}
                      alt={t(photo.title.en, photo.title.ar)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity w-9 h-9 rounded-full bg-white/95 text-[#001830] flex items-center justify-center shadow">
                        <Maximize2 className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                  <div className="p-4 space-y-1">
                    <h4 className="text-sm font-bold text-[#001830] group-hover:text-[#1D4E9E] transition-colors line-clamp-2">
                      {t(photo.title.en, photo.title.ar)}
                    </h4>
                    <p className="text-xs text-slate-600 line-clamp-2">
                      {t(photo.caption.en, photo.caption.ar)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PDF Page 10: Dedicated Scaffolding Services Highlight */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1D4E9E]">
                <Layers className="w-4 h-4" aria-hidden="true" />
                <span>{t('Company Profile · Page 10', 'الملف التعريفي · خدمات السقالات')}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#001830]">
                {t('Certified Scaffolding Services', 'خدمات السقالات المعتمدة')}
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#001830] hover:bg-[#0A2A4D] rounded transition-colors self-start md:self-auto"
            >
              <span>{t('Request Scaffolding Crew', 'طلب فريق سقالات')}</span>
              <Arrow className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SCAFFOLDING_HIGHLIGHTS.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#F6F8FC] border border-slate-200 rounded-lg p-6 space-y-2.5"
              >
                <span className="text-xs font-bold text-[#1D4E9E] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="text-base font-bold text-[#001830]">
                  {t(item.title.en, item.title.ar)}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t(item.desc.en, item.desc.ar)}
                </p>
              </div>
            ))}
          </div>

          {/* All 11 Newly Attached Scaffolding & Excavation Field Photos */}
          <div className="mt-12 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-lg font-bold text-[#001830]">
                  {t(
                    'Scaffolding, Facade & Wellhead Pit Field Gallery',
                    'معرض أعمال السقالات الميدانية وحفر الآبار الصناعية'
                  )}
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  {t(
                    'External building scaffolds, atrium birdcage access, material staging yards, and deep oilfield cellar scaffolding.',
                    'سقالات الواجهات الخارجية والأفنية الداخلية وساحات التخزين وسقالات حفر الآبار الصناعية العميقة.'
                  )}
                </p>
              </div>
              <span className="text-xs font-semibold text-[#1D4E9E] tabular-nums shrink-0">
                {t(
                  `${ATTACHED_SCAFFOLDING_GALLERY_ITEMS.length} Field Photos`,
                  `${ATTACHED_SCAFFOLDING_GALLERY_ITEMS.length} صورة ميدانية`
                )}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {ATTACHED_SCAFFOLDING_GALLERY_ITEMS.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setZoomPhoto(photo)}
                  className="group text-start bg-[#F6F8FC] hover:bg-white border border-slate-200 hover:border-[#1D4E9E] rounded-lg overflow-hidden transition-all duration-200 flex flex-col cursor-pointer"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <ResilientImage
                      src={photo.src}
                      alt={t(photo.title.en, photo.title.ar)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity w-9 h-9 rounded-full bg-white/95 text-[#001830] flex items-center justify-center shadow">
                        <Maximize2 className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                  <div className="p-4 space-y-1">
                    <h4 className="text-sm font-bold text-[#001830] group-hover:text-[#1D4E9E] transition-colors line-clamp-2">
                      {t(photo.title.en, photo.title.ar)}
                    </h4>
                    <p className="text-xs text-slate-600 line-clamp-2">
                      {t(photo.caption.en, photo.caption.ar)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PDF Page 21: 9 Core Activities Deep Teal Strip */}
      <section className="py-14 bg-[#001830] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-semibold text-[#99C4F5] mb-1.5">
              {t('Official Activity Scope', 'نطاق الأنشطة المعتمدة')}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold">
              <span className="text-[#99C4F5]">{t('OUR 9 CORE ', 'الأنشطة ')}</span>
              <span className="text-white">{t('ACTIVITIES', 'التسعة الأساسية')}</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
            {CORE_ACTIVITIES_LIST.map((act) => (
              <div
                key={act.num}
                className="flex items-start gap-3 py-3 border-b border-white/15"
              >
                <span className="text-xs font-bold text-[#99C4F5] tabular-nums mt-0.5 shrink-0">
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

      {/* Complete 500+ Manpower Supply Directory */}
      <section className="py-16 lg:py-20 bg-[#F6F8FC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1D4E9E] mb-2">
                <Users className="w-4 h-4" aria-hidden="true" />
                <span>{t('Aramco, SAP & TUV Approved Workforce', 'قوى عاملة معتمدة من أرامكو وSAP وTUV')}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#001830]">
                {t('500+ Skilled Manpower Supply Categories', 'توريد أكثر من 500 كادر مؤهل في 7 تخصصات')}
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5 p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto">
              <button
                type="button"
                onClick={() => setActiveManpowerId('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  activeManpowerId === 'all' ? 'bg-white text-[#001830] shadow-sm font-semibold' : 'text-slate-600'
                }`}
              >
                {t('All 7 Categories', 'جميع التخصصات')}
              </button>
              {MANPOWER_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveManpowerId(cat.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    activeManpowerId === cat.id
                      ? 'bg-white text-[#001830] shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-[#001830]'
                  }`}
                >
                  {cat.number}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredManpower.map((cat) => (
              <div key={cat.id} className="bg-white border border-slate-200 rounded-lg p-6 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="text-base font-bold text-[#001830]">
                    {cat.number}. {t(cat.title.en, cat.title.ar)}
                  </h3>
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  {t(cat.roles.en, cat.roles.ar).map((role, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#1D4E9E] font-bold" aria-hidden="true">·</span>
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Heavy Equipment Rental & Camp Catering */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#F6F8FC] border border-slate-200 rounded-lg p-8 space-y-5">
            <div className="flex items-center gap-3">
              <Truck className="w-6 h-6 text-[#1D4E9E]" aria-hidden="true" />
              <h2 className="text-xl font-bold text-[#001830]">
                {t('Heavy Equipment & Utility Fleet Rental', 'تأجير المعدات الثقيلة ومركبات الخدمة')}
              </h2>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {t(
                'Well-maintained heavy earthmoving machinery, cranes, and support vehicles available with certified operators for short- and long-term mobilization.',
                'أسطول حديث من المعدات الثقيلة والرافعات ومركبات الخدمة متاح للتأجير مع مشغلين معتمدين للمشاريع القصيرة والطويلة.'
              )}
            </p>
            <ul className="space-y-2 text-sm text-slate-700 pt-2">
              {HEAVY_EQUIPMENT_FLEET.map((eq, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#1D4E9E] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t(eq.en, eq.ar)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#001830] text-white rounded-lg p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Utensils className="w-6 h-6 text-[#99C4F5]" aria-hidden="true" />
                <h2 className="text-xl font-bold text-white">
                  {t('Industrial & Workforce Catering Services', 'خدمات التموين والإعاشة للمشاريع')}
                </h2>
              </div>
              <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed">
                {t(
                  'From hard hats to white collars—uniting nutrition with excellence. Injaz Builders operates hygienic camp management and industrial catering tailored to the hearty appetites of site crews and the discerning expectations of management staff.',
                  'خدمات إعاشة وتموين غذائي متكاملة لمخيمات العمل والمواقع الصناعية، توفر وجبات صحية ومتوازنة تلبي احتياجات القوى العاملة والفرق الإدارية وفق أعلى معايير السلامة الغذائية.'
                )}
              </p>
              <p className="text-sm text-slate-300">
                {t(
                  'Supported by full camp coordination, warehouse management, and temporary site facility mobilization.',
                  'مدعومة بإدارة المخيمات والمستودعات وتجهيز المرافق المؤقتة للمشاريع.'
                )}
              </p>
            </div>
            <div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#001020] bg-[#99C4F5] hover:bg-[#B0D4FA] rounded transition-colors"
              >
                <span>{t('Inquire About Fleet or Catering', 'استفسر عن المعدات أو التموين')}</span>
                <Arrow className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Hardware & Fencing Photos */}
      {zoomPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#001020]/90 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#001830] border border-white/15 rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 text-white">
              <span className="text-xs font-semibold text-[#99C4F5]">
                {t(zoomPhoto.categoryLabel.en, zoomPhoto.categoryLabel.ar)}
              </span>
              <button
                type="button"
                onClick={() => setZoomPhoto(null)}
                aria-label={t('Close', 'إغلاق')}
                className="w-9 h-9 inline-flex items-center justify-center rounded border border-white/20 text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#001020] flex items-center justify-center p-2">
              <ResilientImage
                src={zoomPhoto.src}
                alt={t(zoomPhoto.title.en, zoomPhoto.title.ar)}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
            <div className="px-6 py-4 text-white border-t border-white/10">
              <h3 className="text-base sm:text-lg font-bold">
                {t(zoomPhoto.title.en, zoomPhoto.title.ar)}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                {t(zoomPhoto.caption.en, zoomPhoto.caption.ar)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
