import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import { Callout } from './Callout';

const meta = {
  title: 'Componentes/Feedback/Callout',
  component: Callout,
  args: { overline: 'Sobretítulo', title: 'Título da chamada', children: 'Descrição curta do que acontece ao tocar no botão.' },
  render: (args) => (
    <div className="sb-canvas">
      <div className="sb-w480">
        <Callout {...args} action={<Button>Ver detalhes</Button>} />
      </div>
    </div>
  ),
} satisfies Meta<typeof Callout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const TodosOsEstados: Story = {};
