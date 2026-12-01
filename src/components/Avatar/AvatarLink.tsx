import type { ElementType, ReactNode } from 'react';
import './avatar-link.css';

/**
 * Avatar que leva ao perfil (Post, ActivityPost e Comment). Fica fora do Tab e escondido do leitor de tela porque o
 * nome ao lado já é o mesmo link: assim ninguém passa duas vezes pelo mesmo destino. Sem `href`, só o avatar.
 */
export function AvatarLink({ href, linkComponent: LinkComponent = 'a', children }: { href?: string; linkComponent?: ElementType; children: ReactNode }) {
  if (!href) return <>{children}</>;
  return (
    <LinkComponent href={href} tabIndex={-1} aria-hidden="true" className="nds-avatar-link">
      {children}
    </LinkComponent>
  );
}
