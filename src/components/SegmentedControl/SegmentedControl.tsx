import { useRef, type KeyboardEvent } from 'react';
import { cx } from '../cx';
import { Icon } from '../Icon/Icon';
import type { IconName } from '../Icon/paths';
import './segmented-control.css';

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  /** Ícone opcional antes do rótulo. */
  icon?: IconName;
}

export interface SegmentedControlProps<T extends string> {
  /** Nome acessível do grupo. */
  label: string;
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

/** Escolha entre poucas visualizações, como grade e lista (Figma: Seletor de visualização). As setas do teclado trocam a opção. */
export function SegmentedControl<T extends string>({ label, options, value, onChange, className }: SegmentedControlProps<T>) {
  const root = useRef<HTMLDivElement>(null);
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const forward = event.key === 'ArrowRight' || event.key === 'ArrowDown';
    const back = event.key === 'ArrowLeft' || event.key === 'ArrowUp';
    if (!forward && !back) return;
    event.preventDefault();
    const index = options.findIndex((option) => option.value === value);
    const next = options[(index + (forward ? 1 : -1) + options.length) % options.length];
    onChange(next.value);
    root.current?.querySelector<HTMLElement>(`[data-value="${next.value}"]`)?.focus();
  };
  return (
    <div ref={root} role="radiogroup" aria-label={label} className={cx('nds-segmented', className)}>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            data-value={option.value}
            className={cx('nds-segmented__option', selected && 'nds-segmented__option--selected')}
            onClick={() => onChange(option.value)}
            onKeyDown={onKeyDown}
          >
            {option.icon ? <Icon name={option.icon} size={20} /> : null}
            <span>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
