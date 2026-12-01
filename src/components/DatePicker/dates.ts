/** Utilitários de data (calendário gregoriano, semana começando no domingo). */

export const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const addDays = (date: Date, days: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

export const addMonths = (date: Date, months: number) => {
  const target = new Date(date.getFullYear(), date.getMonth() + months, 1);
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  return new Date(target.getFullYear(), target.getMonth(), Math.min(date.getDate(), lastDay));
};

export const isSameDay = (a: Date | null | undefined, b: Date | null | undefined) =>
  Boolean(a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate());

export const isSameMonth = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();

/** Semanas (de domingo a sábado) que cobrem o mês de `month`. */
export function monthWeeks(month: Date): Date[][] {
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const weekCount = Math.ceil((first.getDay() + daysInMonth) / 7);
  const gridStart = addDays(first, -first.getDay());
  return Array.from({ length: weekCount }, (_, week) =>
    Array.from({ length: 7 }, (_, day) => addDays(gridStart, week * 7 + day)),
  );
}

/** Formata como DD/MM/AAAA. */
export function formatDate(date: Date): string {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${String(date.getFullYear()).padStart(4, '0')}`;
}

/** Lê DD/MM/AAAA. Devolve `null` se o texto não for uma data real. */
export function parseDate(text: string): Date | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text.trim());
  if (!match) return null;
  const [, dd, mm, yyyy] = match;
  const date = new Date(Number(yyyy), Number(mm) - 1, Number(dd));
  const valid =
    date.getFullYear() === Number(yyyy) && date.getMonth() === Number(mm) - 1 && date.getDate() === Number(dd);
  return valid ? date : null;
}

/**
 * Máscara DD/MM/AAAA enquanto a pessoa digita: guarda só os dígitos (até 8) e põe as barras. A barra só aparece
 * depois que o próximo dígito chega, então apagar com Backspace nunca "trava" nela. Se o que mudou foi só uma barra
 * apagada (`previous` tinha os mesmos dígitos), apaga também o dígito antes dela.
 */
export function maskDate(input: string, previous = ''): string {
  let digits = input.replace(/[^0-9]/g, '').slice(0, 8);
  const before = previous.replace(/[^0-9]/g, '');
  if (input.length < previous.length && digits === before) {
    // Onde a barra saiu: tira o dígito logo antes dela.
    let at = 0;
    while (at < input.length && input[at] === previous[at]) at += 1;
    // Barra no fim (não chega a aparecer, mas pode vir colada): só some, sem levar dígito.
    if (at < input.length) {
      const digitsBefore = previous.slice(0, at).replace(/[^0-9]/g, '').length;
      digits = digits.slice(0, Math.max(0, digitsBefore - 1)) + digits.slice(digitsBefore);
    }
  }
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}
