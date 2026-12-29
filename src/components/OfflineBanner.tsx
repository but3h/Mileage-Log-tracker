import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { TRANSLATIONS } from '../i18n/translations';
import type { AppLanguage } from '../types/mileage';

interface OfflineBannerProps {
  language: AppLanguage;
}

export const OfflineBanner: React.FC<OfflineBannerProps> = ({ language }) => {
  const isOnline = useOnlineStatus();
  const t = TRANSLATIONS[language];

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="mb-3 flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/15 px-3.5 py-2.5 text-xs font-medium text-amber-800 dark:text-amber-200"
    >
      <WifiOff className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
      <span>{t.offlineBanner}</span>
    </div>
  );
};
