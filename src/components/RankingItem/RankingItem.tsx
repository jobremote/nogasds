import { forwardRef, type LiHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../cx';
import { Icon } from '../Icon/Icon';
import { IconButton } from '../IconButton/IconButton';
import './ranking-item.css';

export interface RankingItemProps extends Omit<LiHTMLAttributes<HTMLLIElement>, 'title'> {
  position: number;
  /** Título em uma linha. */
  title: string;
  /** Linha de apoio abaixo do título. */
  detail?: ReactNode;
  /** Imagem da capa (proporção 3:4). Sem ela, mostra o espaço reservado. */
  src?: string;
  /** Sobe o item. Ausente, o botão fica desabilitado (primeiro da lista). */
  onMoveUp?: () => void;
  /** Desce o item. Ausente, o botão fica desabilitado (último da lista). */
  onMoveDown?: () => void;
  /** Figma: Estado=Arrastando. */
  dragging?: boolean;
}

/**
 * Item de uma lista ordenável (Figma: Linha de ranking). Use dentro de `<ol>`.
 * Arrastar é do produto: passe `draggable` e os eventos ao item. Os botões são o caminho por teclado e toque.
 */
export const RankingItem = forwardRef<HTMLLIElement, RankingItemProps>(function RankingItem(
  { position, title, detail, src, onMoveUp, onMoveDown, dragging = false, className, ...rest },
  ref,
) {
  return (
    <li {...rest} ref={ref} className={cx('nds-ranking-item', dragging && 'nds-ranking-item--dragging', className)}>
      <span className="nds-ranking-item__handle" aria-hidden="true">
        <Icon name="drag-indicator" size={24} />
      </span>
      <span className="nds-ranking-item__position" aria-hidden="true">
        {position}
      </span>
      <span className="nds-ranking-item__image" aria-hidden="true">
        {src ? <img src={src} alt="" draggable={false} /> : <Icon name="image" size={20} />}
      </span>
      <span className="nds-ranking-item__text">
        <span className="nds-ranking-item__title" title={title}>
          {title}
        </span>
        {detail ? <span className="nds-ranking-item__detail">{detail}</span> : null}
      </span>
      <IconButton size="sm" icon="keyboard-arrow-up" label={`Subir ${title}`} onClick={onMoveUp} disabled={!onMoveUp} />
      <IconButton size="sm" icon="keyboard-arrow-down" label={`Descer ${title}`} onClick={onMoveDown} disabled={!onMoveDown} />
    </li>
  );
});
