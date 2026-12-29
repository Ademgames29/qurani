import React, { useState } from 'react';
import {
  MessageCircle,
  PlaySquare,
  Globe,
  BellRing,
  Clock,
  Lock,
  ArrowRight
} from 'lucide-react';
import { AppLockStatus } from '../utils/quraniLogic';

interface ExternalAppSimulatorProps {
  appLockStatus: AppLockStatus;
  appLockIntervalMinutes: number;
  onSimulateOneMinuteWarning: () => void;
  onTriggerAppLockNow: (appName: string) => void;
  onReturnToQuraniApp: () => void;
}

const PHONE_APPS = [
  {
    id: 'whatsapp',
    name: 'واتساب (المحادثات)',
    icon: MessageCircle,
    color: 'bg-emerald-600 text-white',
    items: [
      { title: 'مجموعة العائلة المباركة', sub: 'تم إرسال ورد اليوم من سورة البقرة', time: '09:38' },
      { title: 'أحمد العتيبي', sub: 'جزاك الله خيرًا، تبقى لي ٣ أجزاء للختم', time: '09:20' },
      { title: 'حلقة التدبر اليومي', sub: 'موعد المراجعة بعد صلاة العصر إن شاء الله', time: 'أمس' }
    ]
  },
  {
    id: 'youtube',
    name: 'يوتيوب (الفيديو)',
    icon: PlaySquare,
    color: 'bg-rose-600 text-white',
    items: [
      { title: 'تلاوة خاشعة لسورة الرعد — راحة للقلوب', sub: 'مشاهدة مستمرة · ١٢ دقيقة', time: 'مباشر' },
      { title: 'كيف تبرمج يومك حول القرآن الكريم؟', sub: 'بودكاست الفجر · ٤٥ ألف مشاهدة', time: 'منذ ساعتين' },
      { title: 'شرح غريب القرآن في دقائق', sub: 'سلسلة البصائر القرآنية', time: 'منذ يومين' }
    ]
  },
  {
    id: 'browser',
    name: 'متصفح الجوال',
    icon: Globe,
    color: 'bg-sky-600 text-white',
    items: [
      { title: 'مواقيت الصلاة والتقويم الهجري', sub: 'صلاة الظهر بعد ساعتين و١٥ دقيقة', time: 'نشط' },
      { title: 'المكتبة الشاملة للتفسير وعلوم القرآن', sub: 'بحث في أسباب النزول والأحكام', time: 'مفتوح' }
    ]
  }
];

export const ExternalAppSimulator: React.FC<ExternalAppSimulatorProps> = ({
  appLockStatus,
  appLockIntervalMinutes,
  onSimulateOneMinuteWarning,
  onTriggerAppLockNow,
  onReturnToQuraniApp
}) => {
  const [selectedAppId, setSelectedAppId] = useState<string>('whatsapp');
  const currentApp = PHONE_APPS.find((a) => a.id === selectedAppId) || PHONE_APPS[0];

  return (
    <div className="space-y-4">
      {/* Explanation Header inside Phone Screen */}
      <div className="rounded-2xl bg-[#1E4D3B] text-white p-4 space-y-2.5 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-emerald-300 shrink-0" />
            <span className="text-xs font-bold">مراقب استخدام تطبيقات الجوال نشط</span>
          </div>
          <span className="font-mono-tabular text-sm font-bold bg-black/25 px-2.5 py-0.5 rounded-lg">
            {appLockStatus.formattedRemaining}
          </span>
        </div>

        <p className="text-[11px] text-emerald-100 leading-relaxed">
          أنت الآن تتصفح تطبيقات الجوال، ويعمل تطبيق «قرآني» في الخلفية لحساب كل {appLockIntervalMinutes} دقيقة وحجز الشاشة بقفل القراءة الذكي.
        </p>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={onSimulateOneMinuteWarning}
            className="min-h-[40px] px-2.5 py-1.5 rounded-xl bg-amber-500/25 border border-amber-300/40 text-amber-100 text-[11px] font-bold flex items-center justify-center gap-1"
          >
            <BellRing className="w-3.5 h-3.5 shrink-0" />
            <span>تنبيه قبل دقيقة (00:55)</span>
          </button>

          <button
            type="button"
            onClick={() => onTriggerAppLockNow(currentApp.name)}
            className="min-h-[40px] px-2.5 py-1.5 rounded-xl bg-white text-[#1E4D3B] text-[11px] font-bold flex items-center justify-center gap-1"
          >
            <Lock className="w-3.5 h-3.5 shrink-0" />
            <span>قفل التطبيق الآن بالآيات</span>
          </button>
        </div>
      </div>

      {/* Switch Active Simulated Phone App */}
      <div className="grid grid-cols-3 gap-2">
        {PHONE_APPS.map((app) => {
          const Icon = app.icon;
          const active = app.id === selectedAppId;
          return (
            <button
              key={app.id}
              type="button"
              onClick={() => setSelectedAppId(app.id)}
              className={`min-h-[54px] p-2 rounded-2xl border flex flex-col items-center justify-center gap-1 transition-all ${
                active
                  ? 'bg-white dark:bg-[#1A2823] border-[#1E4D3B] shadow-sm font-bold'
                  : 'bg-white/60 dark:bg-[#141E1A] border-[#E2DEC9] dark:border-[#23332D] opacity-80'
              }`}
            >
              <div className={`w-7 h-7 rounded-xl flex items-center justify-center ${app.color}`}>
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-[11px] truncate max-w-full">{app.name.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>

      {/* Simulated Active Phone App Feed */}
      <div className="rounded-3xl bg-white dark:bg-[#141E1A] border border-[#E2DEC9] dark:border-[#23332D] p-4 space-y-3">
        <div className="flex items-center justify-between pb-2.5 border-b border-[#E2DEC9]/70 dark:border-[#23332D]">
          <span className="text-xs font-bold">التطبيق المفتوح الآن: {currentApp.name}</span>
          <span className="text-[11px] text-[#5A6B65] dark:text-[#9AB0A8]">جاري حساب الوقت...</span>
        </div>

        <div className="space-y-2.5">
          {currentApp.items.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-[#F7F5F0] dark:bg-[#192520] p-3 flex items-center justify-between gap-3"
            >
              <div className="space-y-0.5">
                <div className="text-xs font-bold">{item.title}</div>
                <div className="text-[11px] text-[#5A6B65] dark:text-[#9AB0A8]">{item.sub}</div>
              </div>
              <span className="text-[10px] font-mono-tabular text-[#5A6B65] dark:text-[#9AB0A8] shrink-0">
                {item.time}
              </span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onReturnToQuraniApp}
          className="w-full min-h-[44px] mt-2 rounded-2xl border border-[#D8D3C4] dark:border-[#2A3D35] text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-black/5 dark:hover:bg-white/5"
        >
          <ArrowRight className="w-4 h-4" />
          <span>العودة إلى واجهة تطبيق «قرآني»</span>
        </button>
      </div>
    </div>
  );
};
