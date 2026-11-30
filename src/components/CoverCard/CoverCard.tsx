import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../cx';
import { Icon } from '../Icon/Icon';
import './cover-card.css';

export interface CoverCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: ReactNode;
  /** Linha de apoio abaixo do título. */
  detail?: ReactNode;
  /** Nota de 1 a 5. Ausente, a linha da nota não aparece. */
  rating?: number;
  /** Imagem da capa (proporção 3:4). Sem ela, mostra o espaço reservado. */
  src?: string;
}

/** Item em grade: capa grande, título (até 2 linhas), apoio e nota opcional (Figma: Card de capa). */
export const CoverCard = forwardRef<HTMLElement, CoverCardProps>(function CoverCard({ title, detail, rating, src, className, ...rest }, ref) {
  return (
    <article {...rest} ref={ref} className={cx('nds-cover-card', className)}>
      <div className="nds-cover-card__image" aria-hidden="true">
        {src ? <img src={src} alt="" /> : <Icon name="image" size={32} />}
      </div>
      <p className="nds-cover-card__title">{title}</p>
      {detail ? <p className="nds-cover-card__detail">{detail}</p> : null}
      {rating ? (
        <p className="nds-cover-card__rating" role="img" aria-label={`Nota ${rating} de 5`}>
          <Icon name="star-fill" size={16} />
          <span aria-hidden="true">{rating}</span>
        </p>
      ) : null}
    </article>
  );
});
