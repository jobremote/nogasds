import { forwardRef, type ElementType, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../cx';
import './result-item.css';

export interface ResultItemProps extends Omit<HTMLAttributes<HTMLLIElement>, 'title' | 'onSelect'> {
  title: ReactNode;
  /** Linha de apoio (por exemplo, ano e plataformas). */
  detail?: ReactNode;
  /** Capa em miniatura. Sem ela, mostra o espaço reservado. */
  thumbnail?: string;
  /** Ação à direita: um botão "Adicionar" ou um selo de status (Figma: Resultado de jogo). */
  action?: ReactNode;
  /** Quando informado, a capa e os textos viram **um só link** para esse endereço; a `action` fica de fora. */
  href?: string;
  /** Escolha do item. Sem `href`, a capa e os textos viram um botão; com `href`, é chamada no clique do link. */
  onSelect?: () => void;
  /** Componente do link (por exemplo, o `Link` do framework). Padrão: `a`. */
  linkComponent?: ElementType;
}

/** Linha de resultado de busca com capa, título, apoio e uma ação. Use dentro de uma lista (`<ul>`). */
export const ResultItem = forwardRef<HTMLLIElement, ResultItemProps>(function ResultItem(
  { title, detail, thumbnail, action, href, onSelect, linkComponent: LinkComponent = 'a', className, ...rest },
  ref,
) {
  const content = (
    <>
      <span className="nds-result-item__thumbnail" aria-hidden="true">
        {thumbnail ? <img src={thumbnail} alt="" /> : null}
      </span>
      <span className="nds-result-item__text">
        <span className="nds-result-item__title">{title}</span>
        {detail ? <span className="nds-result-item__detail">{detail}</span> : null}
      </span>
    </>
  );
  return (
    <li {...rest} ref={ref} className={cx('nds-result-item', className)}>
      {href !== undefined ? (
        <LinkComponent href={href} onClick={onSelect} className="nds-result-item__main nds-result-item__main--interactive">
          {content}
        </LinkComponent>
      ) : onSelect ? (
        <button type="button" onClick={onSelect} className="nds-result-item__main nds-result-item__main--interactive">
          {content}
        </button>
      ) : (
        <div className="nds-result-item__main">{content}</div>
      )}
      {action ? <div className="nds-result-item__action">{action}</div> : null}
    </li>
  );
});
