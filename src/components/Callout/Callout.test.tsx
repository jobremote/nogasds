import { fireEvent, render, screen } from '@testing-library/react';
import { axe } from '../../test/axe';
import { Button } from '../Button/Button';
import { Callout } from './Callout';

const view = (onClick = vi.fn()) =>
  render(
    <Callout overline="Sobretítulo" title="Título" action={<Button onClick={onClick}>Ver detalhes</Button>}>
      Descrição
    </Callout>,
  );

describe('Callout', () => {
  it('é uma região nomeada pelo título, com a ação', () => {
    const onClick = vi.fn();
    view(onClick);
    expect(screen.getByRole('region', { name: 'Título' })).toHaveTextContent('Descrição');
    fireEvent.click(screen.getByRole('button', { name: 'Ver detalhes' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('não tem violações de acessibilidade', async () => {
    const { container } = view();
    expect(await axe(container)).toHaveNoViolations();
  });
});
