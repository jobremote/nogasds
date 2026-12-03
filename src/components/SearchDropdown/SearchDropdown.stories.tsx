import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../Button/Button';
import { ResultItem } from '../ResultItem/ResultItem';
import { SearchField } from '../SearchField/SearchField';
import { SearchSection } from '../SearchSection/SearchSection';
import { SuggestedAccount } from '../SuggestedAccount/SuggestedAccount';
import { SearchDropdown } from './SearchDropdown';

const meta = {
  title: 'Componentes/Formulários/SearchDropdown',
  component: SearchDropdown,
  args: { open: true, label: 'Prévia da busca', field: null, onClose: () => {} },
} satisfies Meta<typeof SearchDropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

function Example({ initialOpen = false, status }: { initialOpen?: boolean; status?: string }) {
  const [open, setOpen] = useState(initialOpen);
  const [value, setValue] = useState('exemplo');
  return (
    <div className="sb-canvas" style={{ minHeight: 560 }}>
      <div style={{ maxWidth: 640 }}>
        <SearchDropdown
          open={open}
          onClose={() => setOpen(false)}
          label="Prévia da busca"
          status={status}
          footer={status ? undefined : <Button variant="ghost" size="sm">Ver todos os resultados</Button>}
          field={
            <SearchField
              label="Buscar"
              value={value}
              onFocus={() => setOpen(true)}
              onChange={(event) => {
                setValue(event.target.value);
                setOpen(true);
              }}
              onClear={() => setValue('')}
            />
          }
        >
          {status ? null : (
            <>
              <SearchSection title="Pessoas">
                <SuggestedAccount name="Nome da conta" handle="@usuario" href="#conta" action={<Button variant="outline" size="sm">Seguir</Button>} />
              </SearchSection>
              <SearchSection title="Itens">
                <ul>
                  <ResultItem title="Título do item" detail="Linha de apoio" href="#um" />
                  <ResultItem title="Outro item" detail="Linha de apoio" onSelect={() => {}} />
                </ul>
              </SearchSection>
            </>
          )}
        </SearchDropdown>
      </div>
    </div>
  );
}

export const Playground: Story = { render: () => <Example /> };
export const TodosOsEstados: Story = { render: () => <Example initialOpen /> };
export const Carregando: Story = { render: () => <Example initialOpen status="Buscando…" /> };
