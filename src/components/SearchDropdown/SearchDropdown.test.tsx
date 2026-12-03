import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { axe } from '../../test/axe';
import { Button } from '../Button/Button';
import { ResultItem } from '../ResultItem/ResultItem';
import { SearchField } from '../SearchField/SearchField';
import { SearchSection } from '../SearchSection/SearchSection';
import { SearchDropdown } from './SearchDropdown';

function Demo({ status }: { status?: string }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  return (
    <>
      <SearchDropdown
        open={open}
        onClose={() => setOpen(false)}
        label="Prévia da busca"
        status={status}
        footer={<Button>Ver todos</Button>}
        field={
          <SearchField
            label="Buscar"
            value={value}
            onFocus={() => setOpen(true)}
            onChange={(event) => {
              setValue(event.target.value);
              setOpen(true);
            }}
          />
        }
      >
        <SearchSection title="Itens">
          <ul>
            <ResultItem title="Primeiro" href="#um" />
          </ul>
        </SearchSection>
      </SearchDropdown>
      <button type="button">Fora</button>
    </>
  );
}

const panel = () => screen.queryByRole('group', { name: 'Prévia da busca' });

describe('SearchDropdown', () => {
  it('abre abaixo do campo e fecha com Esc, devolvendo o foco', async () => {
    render(<Demo />);
    expect(panel()).toBeNull();
    await userEvent.click(screen.getByRole('searchbox'));
    expect(panel()).toBeInTheDocument();
    await userEvent.tab();
    expect(screen.getByRole('link', { name: /Primeiro/ })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    expect(panel()).toBeNull();
    expect(screen.getByRole('searchbox')).toHaveFocus();
  });

  it('as setas andam entre o campo e os itens', async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole('searchbox'));
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('link', { name: /Primeiro/ })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('button', { name: 'Ver todos' })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('searchbox')).toHaveFocus();
    await userEvent.keyboard('{ArrowUp}');
    expect(screen.getByRole('button', { name: 'Ver todos' })).toHaveFocus();
  });

  it('fecha ao clicar fora e quando o foco sai', async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole('searchbox'));
    await userEvent.click(screen.getByRole('button', { name: 'Fora' }));
    expect(panel()).toBeNull();
    await userEvent.click(screen.getByRole('searchbox'));
    await userEvent.tab();
    await userEvent.tab();
    expect(panel()).toBeInTheDocument();
    await userEvent.tab();
    expect(panel()).toBeNull();
  });

  it('anuncia o estado', async () => {
    render(<Demo status="Buscando…" />);
    await userEvent.click(screen.getByRole('searchbox'));
    expect(screen.getByRole('status')).toHaveTextContent('Buscando…');
  });

  it('não tem violações de acessibilidade', async () => {
    const { container } = render(<Demo />);
    await userEvent.click(screen.getByRole('searchbox'));
    expect(await axe(container)).toHaveNoViolations();
  });
});
