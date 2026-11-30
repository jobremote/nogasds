import { forwardRef, type AnchorHTMLAttributes, type ElementType } from 'react';
import { cx } from '../cx';
import { Counter } from '../Counter/Counter';
import { Icon } from '../Icon/Icon';
import type { IconName } from '../Icon/paths';
import type { ButtonSize, ButtonVariant } from '../Button/Button';
import '../Button/button.css';
import '../IconButton/icon-button.css';
import './icon-link.css';

export interface IconLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'aria-label'> {
  /** Ícone da biblioteca Icons. */
  icon: IconName;
  /** Nome acessível (obrigatório: o link não tem texto visível). Inclua a quantidade quando houver `badge`. */
  label: string;
  href: string;
  /** Número sobre o ícone (Figma: Ícone com contador). 0 ou ausente não mostra nada. */
  badge?: number;
  /** Figma: Variante. Padrão: `ghost`. */
  variant?: ButtonVariant;
  /** Figma: Tamanho (Médio 40 px, Pequeno 32 px). */
  size?: ButtonSize;
  /** Página atual. */
  current?: boolean;
  /** Componente do link (por exemplo, o `Link` do framework). Padrão: `a`. */
  linkComponent?: ElementType;
}

/** Link com cara de botão de ícone e contador opcional (por exemplo, o sino de notificações da barra superior). */
export const IconLink = forwardRef<HTMLAnchorElement, IconLinkProps>(function IconLink(
  { icon, label, badge, variant = 'ghost', size = 'md', current, linkComponent: LinkComponent = 'a', className, ...rest },
  ref,
) {
  return (
    <LinkComponent
      {...rest}
      ref={ref}
      aria-label={label}
      aria-current={current ? 'page' : undefined}
      className={cx('nds-button', `nds-button--${variant}`, 'nds-icon-button', `nds-icon-button--${size}`, 'nds-icon-link', className)}
    >
      <Icon name={icon} size={size === 'md' ? 24 : 20} />
      {badge ? <Counter key={badge} className="nds-icon-link__badge" value={badge} aria-hidden="true" /> : null}
    </LinkComponent>
  );
});
