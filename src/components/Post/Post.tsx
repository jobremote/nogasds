import { forwardRef, type ElementType, type HTMLAttributes, type ReactNode } from 'react';
import { AvatarLink } from '../Avatar/AvatarLink';
import { cx } from '../cx';
import { Avatar, type AvatarProps } from '../Avatar/Avatar';
import { IconButton } from '../IconButton/IconButton';
import type { IconName } from '../Icon/paths';
import './post.css';

export interface PostProps extends HTMLAttributes<HTMLElement> {
  /** Nome de quem publicou (também é o nome do avatar). */
  author: string;
  /** Troca o texto do nome por outro conteúdo, normalmente um link para o perfil. Sem ele, mostra `author`. */
  authorLink?: ReactNode;
  /** Linha abaixo do nome: identificador e horário, por exemplo `@usuario · há 2 h`. */
  meta?: ReactNode;
  /** Propriedades do avatar do autor. */
  avatar?: Omit<AvatarProps, 'name' | 'size'>;
  /** Perfil de quem publicou: o avatar vira link para ele (fora do Tab; o nome já é o mesmo link). */
  authorHref?: string;
  /** Componente do link do avatar (por exemplo, o `Link` do framework). Padrão: `a`. */
  linkComponent?: ElementType;
  /** Menu do post, normalmente `<IconButton icon="more-horiz" label="Mais opções" />`. */
  menu?: ReactNode;
  /** Selos do assunto, normalmente `<Badge>`s, **antes** do texto (logo abaixo do autor). */
  tags?: ReactNode;
  /** Selos do assunto **depois do conteúdo** (depois da mídia, antes das ações), como rodapé do post. Pode usar os dois. */
  tagsAfter?: ReactNode;
  /** Texto da publicação. */
  children: ReactNode;
  /** Imagem ou mídia (Figma: Imagem = Sim). */
  media?: ReactNode;
  /** Ações à esquerda (curtir, comentar, compartilhar): use `<PostAction>`. */
  actions?: ReactNode;
  /** Ações à direita (salvar). */
  endActions?: ReactNode;
}

export const Post = forwardRef<HTMLElement, PostProps>(function Post(
  { author, authorLink, authorHref, linkComponent, meta, avatar, menu, tags, tagsAfter, children, media, actions, endActions, className, ...rest },
  ref,
) {
  return (
    <article {...rest} ref={ref} className={cx('nds-post', className)}>
      <header className="nds-post__header">
        <AvatarLink href={authorHref} linkComponent={linkComponent}>
          <Avatar {...avatar} name={author} size="md" />
        </AvatarLink>
        <div className="nds-post__author">
          <p className="nds-post__name">{authorLink ?? author}</p>
          {meta ? <p className="nds-post__meta">{meta}</p> : null}
        </div>
        {menu}
      </header>
      {tags ? <div className="nds-post__tags">{tags}</div> : null}
      <div className="nds-post__body">{children}</div>
      {media ? <div className="nds-post__media">{media}</div> : null}
      {tagsAfter ? <div className="nds-post__tags nds-post__tags--after">{tagsAfter}</div> : null}
      {actions || endActions ? (
        <footer className="nds-post__footer">
          {actions}
          <span className="nds-post__spacer" />
          {endActions}
        </footer>
      ) : null}
    </article>
  );
});

export interface PostActionProps {
  icon: IconName;
  /** Nome acessível, por exemplo "Curtir". */
  label: string;
  /** Contador ao lado do ícone. */
  count?: number;
  /** Quando definido, o botão vira um alternador (`aria-pressed`). Ligado, o contador fica em negrito. */
  pressed?: boolean;
  /** Ícone mostrado quando `pressed` está ligado (por exemplo, o coração preenchido). Sem ele, o ícone não muda. */
  pressedIcon?: IconName;
  onClick?: () => void;
  disabled?: boolean;
}

/** Botão de ícone com contador, para a barra de ações do `Post`. */
export function PostAction({ icon, pressedIcon, label, count, pressed, onClick, disabled }: PostActionProps) {
  return (
    <span className="nds-post-action">
      <IconButton icon={pressed && pressedIcon ? pressedIcon : icon} label={label} size="sm" aria-pressed={pressed} onClick={onClick} disabled={disabled} />
      {count !== undefined ? <span className={cx('nds-post-action__count', pressed && 'nds-post-action__count--pressed')}>{count}</span> : null}
    </span>
  );
}
