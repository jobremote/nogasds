import { forwardRef, useId, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../cx';
import './callout.css';

export interface CalloutProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Linha curta acima do título. */
  overline?: ReactNode;
  title: ReactNode;
  /** Descrição abaixo do título. */
  children?: ReactNode;
  /** Ação principal, normalmente um `<Button>`. */
  action?: ReactNode;
}

/** Convite em destaque com uma ação (Figma: Chamada). Para avisos de estado, use `Banner`. */
export const Callout = forwardRef<HTMLElement, CalloutProps>(function Callout(
  { overline, title, children, action, className, ...rest },
  ref,
) {
  const titleId = useId();
  return (
    <section aria-labelledby={titleId} {...rest} ref={ref} className={cx('nds-callout', className)}>
      {overline ? <p className="nds-callout__overline">{overline}</p> : null}
      <p className="nds-callout__title" id={titleId}>
        {title}
      </p>
      {children ? <p className="nds-callout__description">{children}</p> : null}
      {action ? <div className="nds-callout__action">{action}</div> : null}
    </section>
  );
});
