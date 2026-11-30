import { forwardRef, type ElementType, type HTMLAttributes } from 'react';
import { Counter } from '../Counter/Counter';
import { cx } from '../cx';
import { Icon } from '../Icon/Icon';
import type { IconName } from '../Icon/paths';
import './tab-bar.css';

export interface TabBarItem {
  label: string;
  icon: IconName;
  /** Figma: variante Ativo. */
  active?: boolean;
  /** Com `href` o item é um link; sem, um botão. */
  href?: string;
  onClick?: () => void;
  /** Número sobre o ícone (Figma: Ícone com contador). 0 ou ausente não mostra nada. */
  badge?: number;
  /** Nome acessível do número (por exemplo, "3 não lidas"). */
  badgeLabel?: string;
}

export interface TabBarProps extends HTMLAttributes<HTMLElement> {
  items: TabBarItem[];
  /** Nome acessível da navegação. */
  label: string;
  /** Componente dos links (por exemplo, o `Link` do framework). Padrão: `a`. */
  linkComponent?: ElementType;
}

/** Navegação inferior de mobile (64 px). */
export const TabBar = forwardRef<HTMLElement, TabBarProps>(function TabBar({ items, label, linkComponent: LinkComponent = 'a', className, ...rest }, ref) {
  return (
    <nav {...rest} ref={ref} aria-label={label} className={cx('nds-tab-bar', className)}>
      {items.map((item) => {
        const content = (
          <>
            <span className="nds-tab-bar__icon">
              <Icon name={item.icon} size={24} />
              {item.badge ? <Counter key={item.badge} className="nds-tab-bar__badge" value={item.badge} label={item.badgeLabel} /> : null}
            </span>
            <span className="nds-tab-bar__label">{item.label}</span>
          </>
        );
        const props = {
          className: cx('nds-tab-bar__item', item.active && 'nds-tab-bar__item--active'),
          'aria-current': item.active ? ('page' as const) : undefined,
        };
        return item.href ? (
          <LinkComponent key={item.label} href={item.href} onClick={item.onClick} {...props}>
            {content}
          </LinkComponent>
        ) : (
          <button key={item.label} type="button" onClick={item.onClick} {...props}>
            {content}
          </button>
        );
      })}
    </nav>
  );
});
