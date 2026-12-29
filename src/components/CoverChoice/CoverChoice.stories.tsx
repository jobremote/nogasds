import type { Meta, StoryObj } from '@storybook/react-vite';
import { CoverChoice } from './CoverChoice';

const meta = {
  title: 'Componentes/Conteúdo/CoverChoice',
  component: CoverChoice,
  args: { title: 'Título do item' },
  render: (args) => (
    <div className="sb-canvas">
      <div style={{ width: 160 }}>
        <CoverChoice {...args} />
      </div>
    </div>
  ),
} satisfies Meta<typeof CoverChoice>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const TodosOsEstados: Story = {
  render: () => (
    <div className="sb-canvas">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 160px)', gap: 12 }}>
        <CoverChoice title="Padrão" />
        <CoverChoice title="Selecionado" selected />
        <CoverChoice title="Um título muito longo que precisa ser cortado" />
      </div>
    </div>
  ),
};
