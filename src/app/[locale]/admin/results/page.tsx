'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { standingDivisions } from '@/data/standings';

export default function AdminResultsPage() {
  const t = useTranslations('Admin') as (key: string) => string;
  const locale = useLocale() as 'id' | 'en';
  const [entries, setEntries] = useState(() => standingDivisions[0].entries);

  const adjustPoints = (position: number, delta: number) => {
    setEntries((prev) =>
      prev.map((e) => (e.position === position ? { ...e, points: Math.max(0, e.points + delta) } : e)),
    );
  };

  return (
    <div>
      <h1 className="font-[Barlow_Condensed] text-2xl font-bold italic uppercase text-[#F5F5F5] md:text-3xl">
        {t('results.title')}
      </h1>
      <p className="mt-2 text-[#A1A1AA]">{t('results.description')}</p>
      <p className="mt-2 text-xs text-[#A1A1AA]">{t('results.note')}</p>

      <ul className="mt-6 space-y-3">
        {entries.map((entry) => (
          <li
            key={entry.position}
            className="flex flex-wrap items-center justify-between gap-3 rounded-none border border-[#292929] bg-[#161616] p-4"
          >
            <div className="flex items-center gap-3">
              <span className="font-[Rajdhani] text-xl font-black tabular-nums text-[#09AA9E]">
                #{entry.position}
              </span>
              <div>
                <p className="font-medium text-[#F5F5F5]">{entry.racer[locale]}</p>
                <p className="text-xs text-[#A1A1AA]">{entry.team}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-wider text-[#A1A1AA]">
                {t('results.pointsLabel')}:
              </span>
              <button
                type="button"
                onClick={() => adjustPoints(entry.position, -1)}
                aria-label="-"
                className="min-h-[44px] min-w-[44px] rounded-sm border border-[#292929] bg-[#050505] text-sm text-[#F5F5F5] hover:border-[#09AA9E]"
              >
                −
              </button>
              <span className="w-10 text-center font-[Rajdhani] text-base font-bold tabular-nums text-[#F5F5F5]">
                {entry.points}
              </span>
              <button
                type="button"
                onClick={() => adjustPoints(entry.position, 1)}
                aria-label="+"
                className="min-h-[44px] min-w-[44px] rounded-sm border border-[#292929] bg-[#050505] text-sm text-[#F5F5F5] hover:border-[#09AA9E]"
              >
                +
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
