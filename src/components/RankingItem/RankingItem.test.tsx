import { fireEvent, render, screen } from '@testing-library/react';
import { axe } from '../../test/axe';
import { RankingItem } from './RankingItem';

const view = (onMoveDown = vi.fn()) =>
  render(
    <ol>
      <RankingItem position={1} title="Primeiro item" detail="Detalhe" onMoveDown={onMoveDown} />
      <RankingItem position={2} title="Segundo item" onMoveUp={() => {}} />
    </ol>,
  );

describe('RankingItem', () => {
  it('os botões têm o nome do item e respeitam os limites da lista', () => {
    const onMoveDown = vi.fn();
    view(onMoveDown);
    expect(screen.getByRole('button', { name: 'Subir Primeiro item' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Descer Segundo item' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Descer Primeiro item' }));
    expect(onMoveDown).toHaveBeenCalledTimes(1);
  });

  it('repassa os eventos de arrastar ao item', () => {
    const onDragStart = vi.fn();
    render(
      <ol>
        <RankingItem position={1} title="Item" draggable onDragStart={onDragStart} />
      </ol>,
    );
    fireEvent.dragStart(screen.getByRole('listitem'));
    expect(onDragStart).toHaveBeenCalledTimes(1);
  });

  it('não tem violações de acessibilidade', async () => {
    const { container } = view();
    expect(await axe(container)).toHaveNoViolations();
  });
});
