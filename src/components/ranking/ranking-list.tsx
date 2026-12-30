'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import type { Discipline, Event } from '@/domain/types';
import type { StandingDivision } from '@/data/standings';
import { formatDateTime } from '@/domain/format';

export function RankingEvents({
  events,
  disciplines,
  divisions,
}: {
  events: Event[];
  disciplines: Discipline[];
  divisions: StandingDivision[];
}) {
  const tNav = useTranslations('Nav') as (key: string) => string;
  const tEvents = useTranslations('Events') as (key: string) => string;
  const tRanking = useTranslations('Ranking') as (key: string) => string;
  const locale = useLocale() as 'id' | 'en';
  const [selected, setSelected] = useState<string>('');
  const [divisionId, setDivisionId] = useState<string>(divisions[0]?.id ?? '');
  const [openEventId, setOpenEventId] = useState<string | null>(null);

  const activeDivision = divisions.find((d) => d.id === divisionId) ?? divisions[0];

  const disciplineLabel = (id: string) =>
    disciplines.find((d) => d.id === id)?.label[locale] ?? id;

  const filtered = selected
    ? events.filter((e) => e.disciplineIds.includes(selected))
    : events;

  return (
    <>
      {activeDivision && (
        <section className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#09AA9E]">
              {activeDivision.label[locale]} • {activeDivision.season}
            </p>
            <div className="flex flex-wrap gap-2">
              {divisions.map((div) => (
                <button
                  key={div.id}
                  type="button"
                  onClick={() => setDivisionId(div.id)}
                  className={`min-h-[44px] rounded-sm border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider ${
                    div.id === activeDivision.id
                      ? 'border-[#09AA9E] bg-[#09AA9E] text-black'
                      : 'border-[#292929] bg-[#161616] text-[#A1A1AA] hover:text-[#F5F5F5]'
                  }`}
                >
                  {div.label[locale]}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 overflow-x-auto rounded-none border border-[#292929]">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#292929] bg-[#0D0D0D]">
                  <th className="whitespace-nowrap p-3 text-xs uppercase tracking-wider text-[#A1A1AA]">{tRanking('posCol')}</th>
                  <th className="whitespace-nowrap p-3 text-xs uppercase tracking-wider text-[#A1A1AA]">{tRanking('racerCol')}</th>
                  <th className="whitespace-nowrap p-3 text-xs uppercase tracking-wider text-[#A1A1AA]">{tRanking('teamCol')}</th>
                  <th className="whitespace-nowrap p-3 text-right text-xs uppercase tracking-wider text-[#A1A1AA]">{tRanking('ptsCol')}</th>
                </tr>
              </thead>
              <tbody>
                {activeDivision.entries.map((entry) => (
                  <tr key={entry.position} className="border-b border-[#292929] bg-[#161616]">
                    <td className="whitespace-nowrap p-3 font-[Rajdhani] text-lg font-black tabular-nums text-[#09AA9E]">
                      #{entry.position}
                    </td>
                    <td className="whitespace-nowrap p-3 font-medium text-[#F5F5F5]">
                      {entry.racer[locale]}
                    </td>
                    <td className="whitespace-nowrap p-3 text-[#A1A1AA]">{entry.team}</td>
                    <td className="whitespace-nowrap p-3 text-right font-[Rajdhani] text-base font-bold tabular-nums text-[#F5F5F5]">
                      {entry.points}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-[Barlow_Condensed] text-xl font-bold italic uppercase text-[#F5F5F5]">
            {tNav('events')}
          </h2>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelected('')}
              className={`min-h-[44px] rounded-sm border px-3 py-1.5 text-xs font-medium ${
                selected === ''
                  ? 'border-[#09AA9E] bg-[#09AA9E] text-black'
                  : 'border-[#292929] bg-[#161616] text-[#A1A1AA] hover:text-[#F5F5F5]'
              }`}
            >
              {tEvents('all')}
            </button>
            {disciplines.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelected(d.id)}
                className={`min-h-[44px] rounded-sm border px-3 py-1.5 text-xs font-medium ${
                  selected === d.id
                    ? 'border-[#09AA9E] bg-[#09AA9E] text-black'
                    : 'border-[#292929] bg-[#161616] text-[#A1A1AA] hover:text-[#F5F5F5]'
                }`}
              >
                {d.label[locale]}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-4 space-y-3">
          {filtered.map((e) => {
            const isOpen = openEventId === e.id;
            return (
              <li
                key={e.id}
                className="rounded-none border border-[#292929] bg-[#161616]"
              >
                <button
                  type="button"
                  onClick={() => setOpenEventId(isOpen ? null : e.id)}
                  aria-expanded={isOpen}
                  className="flex min-h-[44px] w-full flex-col gap-1 p-4 text-left sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="font-medium text-[#F5F5F5]">{e.title[locale]}</span>
                  <span className="text-sm text-[#A1A1AA]">
                    {e.disciplineIds.map(disciplineLabel).join(' • ')}
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-[#292929] bg-[#0D0D0D] px-4 py-3 text-xs text-[#A1A1AA]">
                    {e.sessions.length > 0 ? (
                      <ul className="space-y-1">
                        {e.sessions.map((s) => (
                          <li key={s.id} className="flex justify-between gap-2">
                            <span className="text-[#F5F5F5]">{s.label[locale]}</span>
                            <span className="font-[Rajdhani] tabular-nums">
                              {formatDateTime(s.startAt, e.timezone, locale)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p>{tRanking('sessionResultsEmpty')}</p>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
