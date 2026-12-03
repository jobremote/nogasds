import { forwardRef, useId, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../cx';
import './search-section.css';

export interface SearchSectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma: Título (por exemplo, o tipo dos resultados). */
  title: string;
  /** Nível do título, conforme a página. Padrão: 2. */
  headingLevel?: 2 | 3 | 4;
  /** Itens: linhas de conta (`SuggestedAccount`) ou uma lista (`<ul>`) de `ResultItem`. */
  children: ReactNode;
  /** Ação abaixo dos itens, por exemplo, um botão "Ver mais". */
  footer?: ReactNode;
}

/** Bloco de resultados de busca com título (Figma: Seção de resultados). Usado na `SearchDropdown` e em páginas de resultados. */
export const SearchSection = forwardRef<HTMLElement, SearchSectionProps>(function SearchSection(
  { title, headingLevel = 2, footer, className, children, ...rest },
  ref,
) {
  const id = useId();
  const Heading = `h${headingLevel}` as const;
  return (
    <section {...rest} ref={ref} aria-labelledby={id} className={cx('nds-search-section', className)}>
      <Heading id={id} className="nds-search-section__title">
        {title}
      </Heading>
      <div className="nds-search-section__items">{children}</div>
      {footer ? <div className="nds-search-section__footer">{footer}</div> : null}
    </section>
  );
});
