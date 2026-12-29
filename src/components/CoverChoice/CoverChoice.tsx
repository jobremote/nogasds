import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cx } from '../cx';
import { Icon } from '../Icon/Icon';
import './cover-choice.css';

export interface CoverChoiceProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'title' | 'children'> {
  /** Título em uma linha, cortado com reticências. */
  title: string;
  /** Imagem da capa (proporção 3:4). Sem ela, mostra o espaço reservado. */
  src?: string;
  /** Figma: Estado=Selecionado. Ausente, o botão não anuncia seleção. */
  selected?: boolean;
}

/** Opção grande com capa e título (Figma: Escolha por capa). */
export const CoverChoice = forwardRef<HTMLButtonElement, CoverChoiceProps>(function CoverChoice(
  { title, src, selected, className, type = 'button', ...rest },
  ref,
) {
  return (
    <button {...rest} ref={ref} type={type} aria-pressed={selected} className={cx('nds-cover-choice', className)}>
      <span className="nds-cover-choice__image" aria-hidden="true">
        {src ? <img src={src} alt="" /> : <Icon name="image" size={32} />}
      </span>
      <span className="nds-cover-choice__title" title={title}>
        {title}
      </span>
    </button>
  );
});
