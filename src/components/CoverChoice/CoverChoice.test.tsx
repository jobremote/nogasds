import { fireEvent, render, screen } from '@testing-library/react';
import { axe } from '../../test/axe';
import { CoverChoice } from './CoverChoice';

describe('CoverChoice', () => {
  it('é um botão com o nome do título e avisa a escolha', () => {
    const onClick = vi.fn();
    render(<CoverChoice title="Primeira opção" onClick={onClick} />);
    fireEvent.click(screen.getByRole('button', { name: 'Primeira opção' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('anuncia a seleção quando informada', () => {
    render(<CoverChoice title="Opção" selected />);
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'true');
  });

  it('não tem violações de acessibilidade', async () => {
    const { container } = render(<CoverChoice title="Opção" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
