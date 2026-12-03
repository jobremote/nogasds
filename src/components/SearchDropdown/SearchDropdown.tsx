import { forwardRef, useCallback, useEffect, useRef, type FocusEvent, type HTMLAttributes, type KeyboardEvent, type MutableRefObject, type ReactNode, type Ref } from 'react';
import { cx } from '../cx';
import './search-dropdown.css';

export interface SearchDropdownProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Campo de busca, normalmente um `<SearchField>`. */
  field: ReactNode;
  /** Mostra a lista. Quem usa decide quando abrir (por exemplo, a partir de um mínimo de letras). */
  open: boolean;
  /** Pede o fechamento: Esc, clique fora ou saída do foco. */
  onClose: () => void;
  /** Nome acessível da lista. */
  label: string;
  /** Resultados, normalmente `SearchSection`. */
  children?: ReactNode;
  /** Mensagem de estado ("Buscando…", "Nenhum resultado"); é anunciada ao leitor de tela. */
  status?: ReactNode;
  /** Ação no fim da lista, por exemplo, "Ver todos os resultados". */
  footer?: ReactNode;
}

const FOCUSABLE = 'a[href]:not([tabindex="-1"]), button:not(:disabled):not([tabindex="-1"])';

/**
 * Campo de busca com a prévia dos resultados logo abaixo (Figma: Lista suspensa da busca). Fecha com Esc, clique fora ou
 * quando o foco sai. As setas para cima e para baixo andam entre o campo e os itens; Tab segue a ordem normal. O envio
 * com Enter fica por conta do formulário que envolve o campo.
 */
export const SearchDropdown = forwardRef<HTMLDivElement, SearchDropdownProps>(function SearchDropdown(
  { field, open, onClose, label, status, footer, children, className, onKeyDown, onBlur, ...rest },
  ref,
) {
  const root = useRef<HTMLDivElement | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const setRef = useCallback(
    (node: HTMLDivElement | null) => {
      root.current = node;
      if (typeof ref === 'function') ref(node);
      else if (ref) (ref as MutableRefObject<HTMLDivElement | null>).current = node;
    },
    [ref],
  );

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (root.current && !root.current.contains(event.target as Node)) onClose();
    };
    document.addEventListener('pointerdown', onPointer);
    return () => document.removeEventListener('pointerdown', onPointer);
  }, [open, onClose]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (!open || event.defaultPrevented) return;
    const input = root.current?.querySelector('input') ?? null;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      // O foco volta antes do fechamento, para um eventual "abrir ao focar" não reabrir a lista.
      input?.focus();
      onClose();
      return;
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    const items = Array.from(panel.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
    const stops = input ? [input, ...items] : items;
    const index = stops.indexOf(document.activeElement as HTMLElement);
    if (index < 0) return;
    event.preventDefault();
    stops[(index + (event.key === 'ArrowDown' ? 1 : -1) + stops.length) % stops.length]?.focus();
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    onBlur?.(event);
    // Sem destino (clique em área que não recebe foco) quem decide é o clique fora.
    const next = event.relatedTarget as Node | null;
    if (open && next && !event.currentTarget.contains(next)) onClose();
  };

  return (
    // O `div` só escuta teclas e foco dos controles de dentro; ele não é um controle.
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <div {...rest} ref={setRef as Ref<HTMLDivElement>} className={cx('nds-search-dropdown', className)} onKeyDown={handleKeyDown} onBlur={handleBlur}>
      {field}
      {open ? (
        <div ref={panel} role="group" aria-label={label} className="nds-search-dropdown__panel">
          <p className="nds-search-dropdown__status" role="status">
            {status}
          </p>
          {children}
          {footer ? <div className="nds-search-dropdown__footer">{footer}</div> : null}
        </div>
      ) : null}
    </div>
  );
});
