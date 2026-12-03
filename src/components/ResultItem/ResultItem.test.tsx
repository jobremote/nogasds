import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from '../../test/axe';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';
import { ResultItem } from './ResultItem';

describe('ResultItem', () => {
  it('mostra título, apoio e ação', () => {
    render(
      <ul>
        <ResultItem title="Hollow Knight" detail="2017 · PC, Switch" action={<Button>Adicionar</Button>} />
      </ul>,
    );
    expect(screen.getByText('Hollow Knight')).toBeInTheDocument();
    expect(screen.getByText('2017 · PC, Switch')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Adicionar' })).toBeInTheDocument();
  });

  it('a capa é decorativa e opcional', () => {
    const { container, rerender } = render(<ul><ResultItem title="A" thumbnail="/capa.jpg" /></ul>);
    expect(container.querySelector('img')).toHaveAttribute('alt', '');
    rerender(<ul><ResultItem title="A" /></ul>);
    expect(container.querySelector('img')).toBeNull();
    expect(container.querySelector('.nds-result-item__action')).toBeNull();
  });

  it('com endereço, capa e textos viram um link, fora da ação', () => {
    render(<ul><ResultItem title="A" detail="2017" href="/a" action={<Button>Adicionar</Button>} /></ul>);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/a');
    expect(link).toHaveTextContent('A2017');
    expect(link).not.toContainElement(screen.getByRole('button', { name: 'Adicionar' }));
  });

  it('só com onSelect, vira um botão', async () => {
    const onSelect = vi.fn();
    render(<ul><ResultItem title="A" onSelect={onSelect} /></ul>);
    await userEvent.click(screen.getByRole('button', { name: 'A' }));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it('não tem violações de acessibilidade', async () => {
    const { container } = render(
      <ul>
        <ResultItem title="A" detail="2017" thumbnail="/a.jpg" action={<Badge tone="success">Zerado</Badge>} />
        <ResultItem title="B" action={<Button>Adicionar</Button>} />
      </ul>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
