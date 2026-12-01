import { render } from '@testing-library/react';
import { axe } from '../../test/axe';
import { Skeleton } from './Skeleton';

describe('Skeleton', () => {
  it('é decorativo e aceita forma e medidas', async () => {
    const { container } = render(
      <div aria-busy="true">
        <Skeleton />
        <Skeleton shape="block" height={200} />
        <Skeleton shape="circle" height={48} />
      </div>,
    );
    const [text, block, circle] = container.querySelectorAll('.nds-skeleton');
    expect(text).toHaveAttribute('aria-hidden', 'true');
    expect(block).toHaveClass('nds-skeleton--block');
    expect((block as HTMLElement).style.height).toBe('200px');
    expect((circle as HTMLElement).style.width).toBe('48px');
    expect(await axe(container)).toHaveNoViolations();
  });
});
