import { forwardRef, useEffect, useRef, useState, type HTMLAttributes, type KeyboardEvent } from 'react';
import { cx } from '../cx';
import { IconButton } from '../IconButton/IconButton';
import { Icon } from '../Icon/Icon';
import { addDays, addMonths, isSameDay, isSameMonth, monthWeeks, startOfDay } from './dates';
import './date-picker.css';

/** Figma: Vista (Dias, Meses, Anos). */
export type DatePickerView = 'days' | 'months' | 'years';

/** Quantos anos a vista de anos mostra por vez (4 linhas de 3). */
const YEARS_PER_PAGE = 12;

export interface DatePickerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Data selecionada (controlado). */
  value?: Date | null;
  /** Data selecionada inicial (não controlado). */
  defaultValue?: Date | null;
  onChange?: (date: Date) => void;
  /** Idioma dos nomes de mês e dia da semana. Padrão: `pt-BR`. */
  locale?: string;
  /** Datas que não podem ser escolhidas (Figma: Dia desabilitado). */
  isDateDisabled?: (date: Date) => boolean;
  minDate?: Date;
  maxDate?: Date;
  /** Define o dia de "hoje". Útil em testes e histórias; padrão: a data do sistema. */
  today?: Date;
  /** Vista em que o calendário abre quando não há data escolhida. Padrão: `days`. Para data de nascimento, `years`. */
  initialView?: DatePickerView;
  /**
   * Onde o calendário abre quando não há data escolhida: uma data ou uma função que recebe "hoje" (por exemplo, 16 anos
   * atrás), calculada só quando o calendário aparece. Padrão: hoje.
   */
  initialFocus?: Date | ((today: Date) => Date);
  /** Rótulos dos botões de navegação e do título. */
  previousMonthLabel?: string;
  nextMonthLabel?: string;
  previousYearLabel?: string;
  nextYearLabel?: string;
  previousYearsLabel?: string;
  nextYearsLabel?: string;
  chooseMonthYearLabel?: string;
  chooseYearLabel?: string;
}

/**
 * Calendário (Figma: Seletor de data). Tocar no título alterna Dias → Meses → Anos; escolher o ano leva aos meses e o
 * mês leva aos dias. As setas do cabeçalho andam um mês, um ano ou 12 anos, conforme a vista.
 */
export const DatePicker = forwardRef<HTMLDivElement, DatePickerProps>(function DatePicker(
  {
    value: valueProp,
    defaultValue = null,
    onChange,
    locale = 'pt-BR',
    isDateDisabled,
    minDate,
    maxDate,
    today: todayProp,
    initialView = 'days',
    initialFocus,
    previousMonthLabel = 'Mês anterior',
    nextMonthLabel = 'Próximo mês',
    previousYearLabel = 'Ano anterior',
    nextYearLabel = 'Próximo ano',
    previousYearsLabel = 'Anos anteriores',
    nextYearsLabel = 'Próximos anos',
    chooseMonthYearLabel = 'Escolher mês e ano',
    chooseYearLabel = 'Escolher ano',
    className,
    ...rest
  },
  ref,
) {
  const controlled = valueProp !== undefined;
  const [inner, setInner] = useState<Date | null>(defaultValue);
  const value = controlled ? valueProp : inner;
  const today = startOfDay(todayProp ?? new Date());
  const [focused, setFocused] = useState<Date>(() => {
    if (value) return startOfDay(value);
    if (initialFocus) return startOfDay(typeof initialFocus === 'function' ? initialFocus(today) : initialFocus);
    return today;
  });
  const [view, setView] = useState<DatePickerView>(value ? 'days' : initialView);
  const wantsFocus = useRef(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  const disabled = (date: Date) =>
    Boolean((minDate && date < startOfDay(minDate)) || (maxDate && date > startOfDay(maxDate)) || isDateDisabled?.(date));
  // Mês ou ano inteiro fora de minDate e maxDate.
  const monthOff = (year: number, month: number) =>
    Boolean((minDate && new Date(year, month + 1, 0) < startOfDay(minDate)) || (maxDate && new Date(year, month, 1) > startOfDay(maxDate)));
  const yearOff = (year: number) => Boolean((minDate && year < minDate.getFullYear()) || (maxDate && year > maxDate.getFullYear()));

  const select = (date: Date) => {
    if (disabled(date)) return;
    if (!controlled) setInner(date);
    onChange?.(date);
  };

  const moveFocus = (date: Date) => {
    wantsFocus.current = true;
    setFocused(date);
  };

  const showView = (next: DatePickerView, date: Date = focused) => {
    wantsFocus.current = true;
    setView(next);
    setFocused(date);
  };

  useEffect(() => {
    if (!wantsFocus.current) return;
    wantsFocus.current = false;
    bodyRef.current?.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus();
  }, [focused, view]);

  // Troca o ano ou o mês mantendo o dia (sem estourar o fim do mês).
  const withYear = (year: number) => {
    const lastDay = new Date(year, focused.getMonth() + 1, 0).getDate();
    return new Date(year, focused.getMonth(), Math.min(focused.getDate(), lastDay));
  };
  const withMonth = (month: number) => {
    const lastDay = new Date(focused.getFullYear(), month + 1, 0).getDate();
    return new Date(focused.getFullYear(), month, Math.min(focused.getDate(), lastDay));
  };

  const onDaysKeyDown = (event: KeyboardEvent<HTMLTableElement>) => {
    const moves: Record<string, Date | undefined> = {
      ArrowLeft: addDays(focused, -1),
      ArrowRight: addDays(focused, 1),
      ArrowUp: addDays(focused, -7),
      ArrowDown: addDays(focused, 7),
      Home: addDays(focused, -focused.getDay()),
      End: addDays(focused, 6 - focused.getDay()),
      PageUp: addMonths(focused, event.shiftKey ? -12 : -1),
      PageDown: addMonths(focused, event.shiftKey ? 12 : 1),
    };
    const next = moves[event.key];
    if (next) {
      event.preventDefault();
      moveFocus(next);
    }
  };

  // Meses e anos: grade de 3 colunas; as setas andam 1 (para o lado) ou 3 (para cima e para baixo).
  const gridSteps: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 };
  const onCellsKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const step = gridSteps[event.key];
    if (step === undefined) return;
    event.preventDefault();
    moveFocus(view === 'months' ? addMonths(focused, step) : withYear(focused.getFullYear() + step));
  };

  const monthLong = new Intl.DateTimeFormat(locale, { month: 'long' });
  const monthShort = new Intl.DateTimeFormat(locale, { month: 'short' });
  const monthName = monthLong.format(focused);
  const year = focused.getFullYear();
  const pageStart = year - (((year % YEARS_PER_PAGE) + YEARS_PER_PAGE) % YEARS_PER_PAGE);
  const pageLabel = `${pageStart} – ${pageStart + YEARS_PER_PAGE - 1}`;
  const weekdayNarrow = new Intl.DateTimeFormat(locale, { weekday: 'narrow' });
  const weekdayLong = new Intl.DateTimeFormat(locale, { weekday: 'long' });
  const dayLabel = new Intl.DateTimeFormat(locale, { dateStyle: 'full' });
  const sunday = new Date(2023, 0, 1); // 1º/jan/2023 foi um domingo

  const header =
    view === 'days'
      ? { title: `${monthName} ${year}`, action: chooseMonthYearLabel, onTitle: () => showView('months'), prev: previousMonthLabel, next: nextMonthLabel, step: (dir: number) => setFocused(addMonths(focused, dir)) }
      : view === 'months'
        ? { title: String(year), action: chooseYearLabel, onTitle: () => showView('years'), prev: previousYearLabel, next: nextYearLabel, step: (dir: number) => setFocused(withYear(year + dir)) }
        : { title: pageLabel, action: undefined, onTitle: undefined, prev: previousYearsLabel, next: nextYearsLabel, step: (dir: number) => setFocused(withYear(year + dir * YEARS_PER_PAGE)) };

  return (
    <div {...rest} ref={ref} className={cx('nds-date-picker', className)}>
      <div className="nds-date-picker__header">
        <IconButton icon="chevron-left" label={header.prev} size="md" onClick={() => header.step(-1)} />
        {header.onTitle ? (
          <button type="button" className="nds-date-picker__title nds-date-picker__title--button" onClick={header.onTitle}>
            <span aria-live="polite">{header.title}</span>
            <span className="nds-date-picker__visually-hidden">. {header.action}</span>
            <Icon name="keyboard-arrow-down" size={16} />
          </button>
        ) : (
          <span className="nds-date-picker__title" aria-live="polite">
            {header.title}
          </span>
        )}
        <IconButton icon="chevron-right" label={header.next} size="md" onClick={() => header.step(1)} />
      </div>
      <div ref={bodyRef} key={view} className="nds-date-picker__body">
        {view === 'days' ? (
          <table role="grid" className="nds-date-picker__grid" onKeyDown={onDaysKeyDown} aria-label={`${monthName} ${year}`}>
            <thead>
              <tr>
                {Array.from({ length: 7 }, (_, index) => {
                  const day = addDays(sunday, index);
                  return (
                    <th key={index} scope="col" abbr={weekdayLong.format(day)} className="nds-date-picker__weekday">
                      {weekdayNarrow.format(day).toUpperCase()}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {monthWeeks(focused).map((week) => (
                <tr key={week[0].getTime()}>
                  {week.map((date) => {
                    const outside = !isSameMonth(date, focused);
                    const selected = isSameDay(date, value);
                    const isToday = isSameDay(date, today);
                    return (
                      <td key={date.getTime()} role="gridcell" aria-selected={selected}>
                        <button
                          type="button"
                          tabIndex={isSameDay(date, focused) ? 0 : -1}
                          disabled={disabled(date)}
                          aria-label={dayLabel.format(date)}
                          aria-current={isToday ? 'date' : undefined}
                          className={cx(
                            'nds-date-picker__day',
                            outside && 'nds-date-picker__day--outside',
                            selected && 'nds-date-picker__day--selected',
                            isToday && 'nds-date-picker__day--today',
                          )}
                          onClick={() => select(date)}
                        >
                          {date.getDate()}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div role="group" aria-label={view === 'months' ? String(year) : pageLabel} className="nds-date-picker__cells">
            {view === 'months'
              ? Array.from({ length: 12 }, (_, month) => {
                  const date = new Date(year, month, 1);
                  const selected = Boolean(value && value.getFullYear() === year && value.getMonth() === month);
                  return (
                    <button
                      key={month}
                      type="button"
                      tabIndex={focused.getMonth() === month ? 0 : -1}
                      disabled={monthOff(year, month)}
                      aria-label={`${monthLong.format(date)} ${year}`}
                      aria-pressed={selected}
                      className={cx('nds-date-picker__cell', selected && 'nds-date-picker__cell--selected')}
                      onClick={() => showView('days', withMonth(month))}
                      onKeyDown={onCellsKeyDown}
                    >
                      {monthShort.format(date).replace('.', '')}
                    </button>
                  );
                })
              : Array.from({ length: YEARS_PER_PAGE }, (_, index) => {
                  const cellYear = pageStart + index;
                  const selected = value?.getFullYear() === cellYear;
                  return (
                    <button
                      key={cellYear}
                      type="button"
                      tabIndex={cellYear === year ? 0 : -1}
                      disabled={yearOff(cellYear)}
                      aria-pressed={selected}
                      className={cx('nds-date-picker__cell', selected && 'nds-date-picker__cell--selected')}
                      onClick={() => showView('months', withYear(cellYear))}
                      onKeyDown={onCellsKeyDown}
                    >
                      {cellYear}
                    </button>
                  );
                })}
          </div>
        )}
      </div>
    </div>
  );
});
