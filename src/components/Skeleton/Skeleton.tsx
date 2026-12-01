import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../cx';
import './skeleton.css';

export type SkeletonShape = 'text' | 'block' | 'circle';

export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma: Forma (Texto, Bloco, Círculo). Padrão: `text`. */
  shape?: SkeletonShape;
  /** Largura (número em px ou valor CSS). Padrão: 100% (o círculo usa a altura). */
  width?: number | string;
  /** Altura (número em px ou valor CSS). Padrões: texto 12 px, bloco 120 px, círculo 40 px. */
  height?: number | string;
}

const size = (value: number | string | undefined) => (typeof value === 'number' ? `${value}px` : value);

/**
 * Espaço reservado enquanto o conteúdo carrega (Figma: Esqueleto). Pulsa devagar; parado com "reduzir movimento".
 * É decorativo: quem agrupa os esqueletos anuncia o carregamento (por exemplo, `aria-busy` e um texto "Carregando").
 */
export const Skeleton = forwardRef<HTMLSpanElement, SkeletonProps>(function Skeleton({ shape = 'text', width, height, className, style, ...rest }, ref) {
  const box: CSSProperties = { ...style, width: size(width) ?? (shape === 'circle' ? size(height) : undefined), height: size(height) };
  return <span {...rest} ref={ref} aria-hidden="true" className={cx('nds-skeleton', `nds-skeleton--${shape}`, className)} style={box} />;
});
