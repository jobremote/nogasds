import { type ElementType, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../cx';
import './notification-item.css';

export interface NotificationItemProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** Avatar de quem agiu. */
  avatar: ReactNode;
  /** Frase da notificação; ponha o nome em `<strong>`. */
  message: ReactNode;
  /** Trecho do conteúdo (por exemplo, o começo do post). Uma linha, cortada com reticências. */
  excerpt?: ReactNode;
  /** Quando aconteceu (por exemplo, "há 2 h"). */
  time: ReactNode;
  /** Figma: Lida = Não. Fundo sutil e ponto. */
  unread?: boolean;
  /** Para onde a notificação leva. Com ele, a linha inteira é um link. */
  href?: string;
  /** Componente do link (por exemplo, o `Link` do framework). Padrão: `a`. */
  linkComponent?: ElementType;
  /** Nome acessível do ponto de não lida. Padrão: "Não lida". */
  unreadLabel?: string;
}

/** Linha da lista de notificações (Figma: Item de notificação). */
export function NotificationItem({
  avatar,
  message,
  excerpt,
  time,
  unread,
  href,
  linkComponent: LinkComponent = 'a',
  unreadLabel = 'Não lida',
  className,
  ...rest
}: NotificationItemProps) {
  const content = (
    <>
      <span className="nds-notification__avatar">{avatar}</span>
      <span className="nds-notification__text">
        <span className="nds-notification__message">{message}</span>
        {excerpt ? <span className="nds-notification__excerpt">{excerpt}</span> : null}
        <span className="nds-notification__time">{time}</span>
      </span>
      {unread ? <span className="nds-notification__dot" role="img" aria-label={unreadLabel} /> : null}
    </>
  );
  const classes = cx('nds-notification', unread && 'nds-notification--unread', className);
  return href ? (
    <LinkComponent {...rest} href={href} className={classes}>
      {content}
    </LinkComponent>
  ) : (
    <div {...rest} className={classes}>
      {content}
    </div>
  );
}
