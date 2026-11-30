import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../cx';
import './counter.css';

export interface CounterProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Quantidade. Acima de `max` mostra "max+". */
  value: number;
  /** Padrão: 99. */
  max?: number;
  /** Nome acessível (por exemplo, "3 notificações não lidas"). Sem ele, lê só o número. */
  label?: string;
}

/** Número de itens novos, em destaque (Figma: Contador). */
export const Counter = forwardRef<HTMLSpanElement, CounterProps>(function Counter({ value, max = 99, label, className, ...rest }, ref) {
  const shown = value > max ? `${max}+` : String(value);
  return (
    <span {...rest} ref={ref} className={cx('nds-counter', className)} role={label ? 'img' : undefined} aria-label={label}>
      {label ? <span aria-hidden="true">{shown}</span> : shown}
    </span>
  );
});
