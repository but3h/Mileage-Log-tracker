import React, { useState } from 'react';
import { Download, PlusSquare, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { TRANSLATIONS } from '../i18n/translations';
import type { AppLanguage } from '../types/mileage';

interface PWAInstallButtonProps {
  language: AppLanguage;
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  language,
  compact = false,
}) => {
  const { isInstallable, isInstalled, isIOS, isAndroid, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const t = TRANSLATIONS[language];

  if (isInstalled) {
    return null;
  }

  const handleTrigger = async () => {
    if (isInstallable) {
      await install();
    } else {
      setShowGuide(true);
    }
  };

  if (compact) {
    if (!isInstallable && !isIOS && !isAndroid) {
      return null;
    }
    return (
      <>
        <button
          type="button"
          onClick={handleTrigger}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-indigo-600 px-3 text-xs font-semibold text-white transition hover:bg-indigo-500 active:scale-[0.98] whitespace-nowrap shrink-0"
          aria-label={t.nav.install}
        >
          <Download className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">{t.nav.install}</span>
        </button>

        {showGuide && (
          <InstallGuideModal
            language={language}
            isIOS={isIOS}
            isAndroid={isAndroid}
            onClose={() => setShowGuide(false)}
          />
        )}
      </>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={handleTrigger}
        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white transition hover:bg-indigo-500 active:scale-[0.98] whitespace-nowrap"
      >
        <Download className="h-4 w-4 shrink-0" />
        <span>
          {isInstallable
            ? t.install.buttonPrompt
            : isIOS
              ? t.install.buttonIOS
              : t.install.buttonDefault}
        </span>
      </button>

      {showGuide && (
        <InstallGuideModal
          language={language}
          isIOS={isIOS}
          isAndroid={isAndroid}
          onClose={() => setShowGuide(false)}
        />
      )}
    </>
  );
};

interface InstallGuideModalProps {
  language: AppLanguage;
  isIOS: boolean;
  isAndroid: boolean;
  onClose: () => void;
}

const InstallGuideModal: React.FC<InstallGuideModalProps> = ({
  language,
  isIOS,
  isAndroid,
  onClose,
}) => {
  const t = TRANSLATIONS[language];
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-guide-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-t-3xl border border-slate-200 bg-white p-5 pb-safe text-slate-900 shadow-2xl dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 sm:rounded-2xl animate-sheet-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-300 dark:bg-slate-700 sm:hidden" />
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600/15 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
              <Smartphone className="h-5 w-5" />
            </div>
            <h3 id="install-guide-title" className="text-base font-bold">
              {t.install.modalTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            aria-label="Close install guide"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t.install.modalDesc}</p>

        <div className="mt-4 space-y-4">
          <div className={isIOS ? '' : 'opacity-90'}>
            <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              {t.install.iosHeading}
            </div>
            <ol className="mt-2 space-y-2 text-sm text-slate-700 dark:text-slate-300">
              <li className="flex items-start gap-2.5">
                <span className="font-mono-num mt-0.5 text-xs font-bold text-slate-400">1.</span>
                <span>
                  {t.install.iosStep1Prefix}
                  <Share className="mx-0.5 inline h-4 w-4 text-sky-500" />{' '}
                  <strong>{t.install.iosStep1Mid}</strong>
                  {t.install.iosStep1Suffix}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono-num mt-0.5 text-xs font-bold text-slate-400">2.</span>
                <span>
                  {t.install.iosStep2Prefix}
                  <PlusSquare className="mx-0.5 inline h-4 w-4 text-indigo-500" />{' '}
                  <strong>{t.install.iosStep2Bold}</strong>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono-num mt-0.5 text-xs font-bold text-slate-400">3.</span>
                <span>
                  {t.install.iosStep3Prefix}
                  <strong>{t.install.iosStep3Bold}</strong>
                  {t.install.iosStep3Suffix}
                </span>
              </li>
            </ol>
          </div>

          <div
            className={`border-t border-slate-200 pt-4 dark:border-slate-800 ${
              isAndroid ? '' : 'opacity-90'
            }`}
          >
            <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              {t.install.androidHeading}
            </div>
            <ol className="mt-2 space-y-2 text-sm text-slate-700 dark:text-slate-300">
              <li className="flex items-start gap-2.5">
                <span className="font-mono-num mt-0.5 text-xs font-bold text-slate-400">1.</span>
                <span>{t.install.androidStep1}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono-num mt-0.5 text-xs font-bold text-slate-400">2.</span>
                <span>
                  {t.install.androidStep2Prefix}
                  <strong>Install app</strong>
                  {t.install.androidStep2Or}
                  <strong>Add to Home screen</strong>
                </span>
              </li>
            </ol>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 min-h-[44px] w-full rounded-xl bg-slate-900 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
        >
          {t.install.gotIt}
        </button>
      </div>
    </div>
  );
};
