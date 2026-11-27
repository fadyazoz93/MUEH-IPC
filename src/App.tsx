import React, { useEffect, useState } from 'react';
import { ArrowUpLeft } from 'lucide-react';
import heroVisual from './assets/images/futuristic_light_medical_center_1794850624631.jpg';

type AppCardId =
  | 'ipc-reports'
  | 'ipc-training'
  | 'ipc-hhc'
  | 'ipc-ssi'
  | 'ipc-assessment'
  | 'ipc-vaccination'
  | 'ipc-kpis';

interface PortalAppItem {
  id: AppCardId;
  indexLabel: string;
  categoryLabel: string;
  title: string;
  description: string;
  url: string;
}

const PORTAL_APPS: PortalAppItem[] = [
  {
    id: 'ipc-reports',
    indexLabel: '01',
    categoryLabel: 'المتابعة الميدانية',
    title: 'تقارير المرور',
    description:
      'تسجيل ومتابعة جولات المرور الدورية على الأقسام الطبية، ورصد الملاحظات والتوصيات التصحيحية.',
    url: 'https://mueh-ipc-reports.vercel.app/',
  },
  {
    id: 'ipc-training',
    indexLabel: '02',
    categoryLabel: 'التدريب والتأهيل',
    title: 'البرنامج التدريبي',
    description:
      'إدارة الخطط التدريبية الشهرية للكوادر الصحية، وتسجيل الحضور والسياسات التدريبية المعتمدة.',
    url: 'https://mueh-ipc-training.vercel.app/',
  },
  {
    id: 'ipc-hhc',
    indexLabel: '03',
    categoryLabel: 'معايير منظمة الصحة العالمية',
    title: 'إحصائية غسيل الأيدي',
    description:
      'توثيق جلسات الملاحظة المباشرة للامتثال لغسيل الأيدي وحساب نسب الالتزام حسب الفئات الطبية.',
    url: 'https://mueh-ipc-hhc.vercel.app/',
  },
  {
    id: 'ipc-ssi',
    indexLabel: '04',
    categoryLabel: 'الترصد الوبائي',
    title: 'تقصى حالات عدوى الموضع الجراحي',
    description:
      'رصد ومتابعة حالات عدوى الموضع الجراحي بعد العمليات، وتحليل عوامل الخطورة والإجراءات الوقائية.',
    url: 'https://mueh-ipc-ssi.vercel.app/',
  },
  {
    id: 'ipc-assessment',
    indexLabel: '05',
    categoryLabel: 'تقييم الأداء والالتزام',
    title: 'التقييمات الدورية',
    description:
      'متابعة وتنفيذ التقييمات الدورية للكوادر والأقسام لقياس مدى الالتزام بسياسات مكافحة العدوى.',
    url: 'https://mueh-ipc-assessment.vercel.app/',
  },
  {
    id: 'ipc-vaccination',
    indexLabel: '06',
    categoryLabel: 'الصحة المهنية والوقاية',
    title: 'برنامج التطعيمات',
    description:
      'متابعة سجلات التطعيمات الوقائية للكوادر الطبية والتمريضية ومواعيد الجرعات التنشيطية الدورية.',
    url: 'https://mueh-ipc-vaccination.vercel.app/',
  },
  {
    id: 'ipc-kpis',
    indexLabel: '07',
    categoryLabel: 'قياس الجودة والامتثال',
    title: 'مؤشرات الأداء',
    description:
      'متابعة وتحليل مؤشرات الأداء الرئيسية لمكافحة العدوى ومقارنة نسب الامتثال بالمعايير المستهدفة.',
    url: 'https://mueh-ipc-kpis.vercel.app/',
  },
];

function useAnimatedFavicon() {
  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }

    let phase = 0;
    const drawFrame = () => {
      if (document.hidden) return;

      phase = (phase + 0.14) % (Math.PI * 2);
      const scanProgress = (Math.sin(phase) + 1) / 2;
      const scanY = 6 + scanProgress * 52;
      const pulse = (Math.cos(phase) + 1) / 2;

      ctx.clearRect(0, 0, 64, 64);

      // Full-bleed bold chamfered chassis so favicon reads large at 16x16
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(2, 14);
      ctx.lineTo(14, 2);
      ctx.lineTo(62, 2);
      ctx.lineTo(62, 50);
      ctx.lineTo(50, 62);
      ctx.lineTo(2, 62);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, 0, 64, 64);
      grad.addColorStop(0, pulse > 0.5 ? '#0F766E' : '#115E59');
      grad.addColorStop(1, '#0D9488');
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.lineWidth = 3;
      ctx.strokeStyle = '#042F2E';
      ctx.stroke();

      // Clip scanner sweep inside the full-bleed chassis
      ctx.clip();

      // Wide glowing cyan-white scanner band
      const bandGrad = ctx.createLinearGradient(0, scanY - 12, 0, scanY + 12);
      bandGrad.addColorStop(0, 'rgba(45, 212, 191, 0)');
      bandGrad.addColorStop(0.5, 'rgba(153, 246, 228, 0.72)');
      bandGrad.addColorStop(1, 'rgba(45, 212, 191, 0)');
      ctx.fillStyle = bandGrad;
      ctx.fillRect(0, scanY - 12, 64, 24);

      // Sharp bright core laser sweep line
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, scanY - 2, 64, 4);

      ctx.restore();

      // Bold high-contrast medical cross spanning almost the entire favicon
      ctx.strokeStyle = pulse > 0.55 ? '#FFFFFF' : '#CCFBF1';
      ctx.lineWidth = 8.5;
      ctx.lineCap = 'square';
      ctx.beginPath();
      ctx.moveTo(32, 13);
      ctx.lineTo(32, 51);
      ctx.moveTo(13, 32);
      ctx.lineTo(51, 32);
      ctx.stroke();

      link!.type = 'image/png';
      link!.href = canvas.toDataURL('image/png');
    };

    drawFrame();
    const intervalId = window.setInterval(drawFrame, 90);
    return () => {
      window.clearInterval(intervalId);
    };
  }, []);
}

function BrandAnimatedIcon() {
  return (
    <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" aria-hidden="true">
      <path
        d="M16 3L27 7.2V15.5C27 22.1 22.3 27.2 16 29.3C9.7 27.2 5 22.1 5 15.5V7.2L16 3Z"
        fill="#0F766E"
        fillOpacity="0.1"
        stroke="#0F766E"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M16 10.5V20.5M11 15.5H21"
        stroke="#0F766E"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <line
        x1="7.5"
        y1="15.5"
        x2="24.5"
        y2="15.5"
        stroke="#06B6D4"
        strokeWidth="2.1"
        strokeLinecap="round"
        className="animate-scan-beam"
      />
    </svg>
  );
}

function CardAnimatedIcon({ id }: { id: AppCardId }) {
  if (id === 'ipc-reports') {
    return (
      <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none" aria-hidden="true">
        <rect
          x="8"
          y="7"
          width="24"
          height="27"
          rx="3"
          fill="#0F766E"
          fillOpacity="0.08"
          stroke="#0F766E"
          strokeWidth="2.2"
        />
        <path
          d="M14.5 7V5C14.5 3.9 15.4 3 16.5 3H23.5C24.6 3 25.5 3.9 25.5 5V7"
          stroke="#0F766E"
          strokeWidth="2.2"
        />
        <path
          d="M12.5 21H16L18 15.5L21 26L23 19.5L25 21H27.5"
          stroke="#0F766E"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-pulse-line"
        />
        <g className="animate-scan-beam">
          <rect x="10" y="17.5" width="20" height="5" rx="1" fill="#06B6D4" fillOpacity="0.24" />
          <line
            x1="10"
            y1="20"
            x2="30"
            y2="20"
            stroke="#06B6D4"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      </svg>
    );
  }

  if (id === 'ipc-training') {
    return (
      <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none" aria-hidden="true">
        <g className="animate-orbit-slow">
          <circle
            cx="20"
            cy="20"
            r="15.5"
            stroke="#06B6D4"
            strokeWidth="2"
            strokeDasharray="10 6"
            strokeLinecap="round"
          />
          <circle cx="20" cy="4.5" r="2.6" fill="#06B6D4" />
        </g>
        <circle
          cx="20"
          cy="20"
          r="11.5"
          stroke="#0F766E"
          strokeOpacity="0.25"
          strokeWidth="1.4"
          strokeDasharray="3 4"
          className="animate-orbit-reverse"
        />
        <g className="animate-droplet-float">
          <path
            d="M20 11.5L30 16L20 20.5L10 16L20 11.5Z"
            fill="#0F766E"
            fillOpacity="0.14"
            stroke="#0F766E"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M14 18.5V24C14 25.8 16.7 27.3 20 27.3C23.3 27.3 26 25.8 26 24V18.5"
            stroke="#0F766E"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>
      </svg>
    );
  }

  if (id === 'ipc-ssi') {
    return (
      <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none" aria-hidden="true">
        <g className="animate-orbit-slow">
          <circle
            cx="20"
            cy="20"
            r="15.5"
            stroke="#06B6D4"
            strokeWidth="1.9"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
          <circle cx="35.5" cy="20" r="2.2" fill="#06B6D4" />
        </g>
        <circle
          cx="20"
          cy="20"
          r="9.5"
          fill="#0F766E"
          fillOpacity="0.1"
          stroke="#0F766E"
          strokeWidth="2.1"
        />
        <path
          d="M20 7.5V12M20 28V32.5M7.5 20H12M28 20H32.5"
          stroke="#0F766E"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle
          cx="20"
          cy="20"
          r="3.2"
          fill="#06B6D4"
          className="animate-pulse-line"
        />
        <g className="animate-scan-beam">
          <line
            x1="12"
            y1="20"
            x2="28"
            y2="20"
            stroke="#06B6D4"
            strokeWidth="1.9"
            strokeOpacity="0.65"
            strokeLinecap="round"
          />
        </g>
      </svg>
    );
  }

  if (id === 'ipc-assessment') {
    return (
      <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none" aria-hidden="true">
        <g className="animate-orbit-slow">
          <circle
            cx="20"
            cy="20"
            r="16"
            stroke="#06B6D4"
            strokeWidth="1.9"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
          <circle cx="36" cy="20" r="2.2" fill="#06B6D4" />
        </g>
        <polygon
          points="20,7 31,13.5 31,26.5 20,33 9,26.5 9,13.5"
          fill="#0F766E"
          fillOpacity="0.1"
          stroke="#0F766E"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <g className="animate-scan-beam">
          <line
            x1="12"
            y1="20"
            x2="28"
            y2="20"
            stroke="#06B6D4"
            strokeWidth="2"
            strokeOpacity="0.6"
            strokeLinecap="round"
          />
        </g>
        <path
          d="M14.5 20.5L18.2 24.2L26 16"
          stroke="#0F766E"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-pulse-line"
        />
      </svg>
    );
  }

  if (id === 'ipc-kpis') {
    return (
      <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none" aria-hidden="true">
        <path
          d="M7 31H33"
          stroke="#0F766E"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <rect
          x="9.5"
          y="22"
          width="5"
          height="9"
          rx="1.2"
          fill="#0F766E"
          fillOpacity="0.18"
          stroke="#0F766E"
          strokeWidth="2"
        />
        <rect
          x="17.5"
          y="16.5"
          width="5"
          height="14.5"
          rx="1.2"
          fill="#0F766E"
          fillOpacity="0.18"
          stroke="#0F766E"
          strokeWidth="2"
        />
        <rect
          x="25.5"
          y="11"
          width="5"
          height="20"
          rx="1.2"
          fill="#06B6D4"
          fillOpacity="0.22"
          stroke="#0F766E"
          strokeWidth="2"
        />
        <path
          d="M10 17L18 12.5L23.5 14.5L31 7.5"
          stroke="#06B6D4"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-pulse-line"
        />
        <circle cx="31" cy="7.5" r="2.3" fill="#06B6D4" className="animate-droplet-float" />
      </svg>
    );
  }

  if (id === 'ipc-vaccination') {
    return (
      <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none" aria-hidden="true">
        <circle
          cx="20"
          cy="20"
          r="15"
          stroke="#06B6D4"
          strokeWidth="1.6"
          strokeOpacity="0.45"
          className="animate-ripple-expand"
        />
        <g className="animate-droplet-float">
          <path
            d="M25.5 9.5L30.5 14.5M28 12L25 15M15.5 24.5L10.5 29.5M12.5 27.5L9 31"
            stroke="#0F766E"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M23.5 13.5L26.5 16.5L17.5 25.5L14.5 22.5L23.5 13.5Z"
            fill="#0F766E"
            fillOpacity="0.14"
            stroke="#0F766E"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M20.5 16.5L23.5 19.5"
            stroke="#06B6D4"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M21 11L29 19"
            stroke="#0F766E"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
        <path
          d="M28.5 26.5V31.5M26 29H31"
          stroke="#06B6D4"
          strokeWidth="2.3"
          strokeLinecap="round"
          className="animate-pulse-line"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none" aria-hidden="true">
      <circle
        cx="20"
        cy="23"
        r="10"
        stroke="#06B6D4"
        strokeWidth="2"
        className="animate-ripple-expand"
      />
      <circle
        cx="20"
        cy="23"
        r="10"
        stroke="#14B8A6"
        strokeWidth="1.8"
        className="animate-ripple-expand-delayed"
      />
      <g className="animate-droplet-float">
        <path
          d="M20 7.5C20 7.5 12 16.8 12 22.8C12 27.2 15.6 30.8 20 30.8C24.4 30.8 28 27.2 28 22.8C28 16.8 20 7.5 20 7.5Z"
          fill="#0D9488"
          fillOpacity="0.15"
          stroke="#0F766E"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path
          d="M17 23.2C17 25 18.4 26.4 20.2 26.4"
          stroke="#06B6D4"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export default function App() {
  const [heroImageError, setHeroImageError] = useState(false);
  useAnimatedFavicon();

  return (
    <div className="min-h-screen flex flex-col clinical-grid-bg text-slate-900">
      <header className="sticky top-0 z-20 bg-white/85 backdrop-blur-md border-b border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="/"
            className="inline-flex items-center gap-3 font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
          >
            <span className="p-px bg-teal-400/90 clinical-icon-chamfer shrink-0">
              <span className="w-11 h-11 bg-teal-50 clinical-icon-chamfer-inner text-teal-700 flex items-center justify-center">
                <BrandAnimatedIcon />
              </span>
            </span>
            <span>منظومة مكافحة العدوى</span>
          </a>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-8 pb-10 border-b border-slate-200/90">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
            <div className="flex items-center gap-2 text-xs font-medium text-teal-700">
              <span>المراكز الطبية</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-slate-500">وحدة الجودة ومكافحة العدوى</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-slate-900 leading-[1.22]">
              البوابة الموحدة لتطبيقات مكافحة العدوى
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              منصة دخول مركزي للكوادر الطبية والإدارية للوصول المباشر إلى تقارير المرور،
              البرنامج التدريبي، إحصائية غسيل الأيدي، تقصى عدوى الموضع الجراحي، التقييمات الدورية،
              برنامج التطعيمات، ومؤشرات الأداء.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-56 sm:h-64 lg:h-full lg:min-h-[250px] overflow-hidden rounded-xl border border-slate-200/90 bg-white">
              {!heroImageError ? (
                <img
                  src={heroVisual}
                  alt="مركز طبي مستقبلي مشرق لوحدة الجودة ومكافحة العدوى"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-white via-teal-50/60 to-slate-100 text-teal-700">
                  <BrandAnimatedIcon />
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/15 via-transparent to-transparent"
              />

              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-teal-600/60"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-teal-600/60"
              />
            </div>
          </div>
        </section>

        <section
          aria-label="قائمة التطبيقات"
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {PORTAL_APPS.map((app) => (
            <a
              key={app.id}
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block p-px bg-slate-300/85 clinical-card-chamfer transition-colors duration-200 hover:bg-teal-500/85 focus-visible:bg-teal-600 focus-visible:outline-none"
            >
              <div className="relative h-full bg-gradient-to-b from-white to-[#F7FAFC] clinical-card-chamfer-inner p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200 group-hover:from-white group-hover:to-teal-50/45">
                {/* Top calibration bar */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-10 h-[2.5px] w-14 bg-teal-600/45 group-hover:bg-teal-600 transition-colors duration-200"
                />

                {/* Subtle geometric clinical schematic accent */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 120"
                  className="pointer-events-none absolute top-3 left-3 w-24 h-24 text-teal-700/[0.06] group-hover:text-teal-600/[0.13] transition-colors duration-200"
                  fill="none"
                >
                  {app.id === 'ipc-reports' && (
                    <>
                      <rect x="24" y="20" width="72" height="72" stroke="currentColor" strokeWidth="1" />
                      <path d="M24 44H96M24 68H96M48 20V92M72 20V92" stroke="currentColor" strokeWidth="0.75" />
                      <path d="M32 62L46 62L53 46L62 74L70 54L77 62L88 62" stroke="currentColor" strokeWidth="1.5" />
                    </>
                  )}
                  {app.id === 'ipc-training' && (
                    <>
                      <polygon points="60,16 98,38 98,82 60,104 22,82 22,38" stroke="currentColor" strokeWidth="1" />
                      <polygon points="60,30 86,45 86,75 60,90 34,75 34,45" stroke="currentColor" strokeWidth="0.75" />
                      <circle cx="60" cy="60" r="10" stroke="currentColor" strokeWidth="1.2" />
                    </>
                  )}
                  {app.id === 'ipc-hhc' && (
                    <>
                      <circle cx="60" cy="60" r="38" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                      <circle cx="60" cy="60" r="24" stroke="currentColor" strokeWidth="0.9" />
                      <path d="M60 32C60 32 45 50 45 61C45 69.3 51.7 76 60 76C68.3 76 75 69.3 75 61C75 50 60 32 60 32Z" stroke="currentColor" strokeWidth="1.3" />
                    </>
                  )}
                  {app.id === 'ipc-ssi' && (
                    <>
                      <circle cx="60" cy="60" r="36" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" />
                      <circle cx="60" cy="60" r="20" stroke="currentColor" strokeWidth="1" />
                      <path d="M60 16V104M16 60H104" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" />
                      <circle cx="60" cy="60" r="5" stroke="currentColor" strokeWidth="1.4" />
                    </>
                  )}
                  {app.id === 'ipc-assessment' && (
                    <>
                      <polygon points="60,18 96,60 60,102 24,60" stroke="currentColor" strokeWidth="1" />
                      <polygon points="60,32 82,60 60,88 38,60" stroke="currentColor" strokeWidth="0.85" />
                      <path d="M60 18V102M24 60H96" stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 3" />
                      <path d="M51 60L57.5 66.5L70 53" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </>
                  )}
                  {app.id === 'ipc-kpis' && (
                    <>
                      <path d="M22 92H98M22 24V92" stroke="currentColor" strokeWidth="1" />
                      <rect x="32" y="64" width="12" height="28" stroke="currentColor" strokeWidth="1" />
                      <rect x="54" y="48" width="12" height="44" stroke="currentColor" strokeWidth="1" />
                      <rect x="76" y="32" width="12" height="60" stroke="currentColor" strokeWidth="1" />
                      <path d="M30 56L56 40L84 24" stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 3" />
                    </>
                  )}
                  {app.id === 'ipc-vaccination' && (
                    <>
                      <path d="M60 18L92 30V58C92 78 78 93 60 100C42 93 28 78 28 58V30L60 18Z" stroke="currentColor" strokeWidth="1" />
                      <path d="M60 30L82 38.5V57.5C82 72 72.5 83.5 60 89C47.5 83.5 38 72 38 57.5V38.5L60 30Z" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" />
                      <path d="M60 46V74M46 60H74" stroke="currentColor" strokeWidth="1.5" />
                    </>
                  )}
                </svg>

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-4">
                    <div className="p-px bg-teal-400/90 clinical-icon-chamfer group-hover:bg-teal-600 transition-colors duration-200 shrink-0">
                      <div className="w-16 h-16 bg-gradient-to-br from-teal-50 to-cyan-50/70 clinical-icon-chamfer-inner text-teal-800 flex items-center justify-center group-hover:from-teal-50 group-hover:to-cyan-100/70 transition-colors duration-200">
                        <CardAnimatedIcon id={app.id} />
                      </div>
                    </div>

                    <div className="w-9 h-9 rounded-md border border-slate-200 bg-slate-50 flex items-center justify-center text-slate-400 group-hover:border-teal-400 group-hover:bg-teal-50 group-hover:text-teal-700 transition-colors duration-200 shrink-0">
                      <ArrowUpLeft
                        className="w-4 h-4 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div className="mt-7 flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono-nums font-semibold text-teal-700">
                      {app.indexLabel}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span>{app.categoryLabel}</span>
                  </div>

                  <h2 className="mt-2 font-display text-xl font-bold text-slate-900 group-hover:text-teal-700 transition-colors duration-200">
                    {app.title}
                  </h2>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {app.description}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </section>
      </main>

      <footer className="border-t border-slate-200/90 bg-white/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between text-xs text-slate-500">
          <span>منظومة مكافحة العدوى — البوابة الموحدة للمراكز الطبية</span>
        </div>
      </footer>
    </div>
  );
}
