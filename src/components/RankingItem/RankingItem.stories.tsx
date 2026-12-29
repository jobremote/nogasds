import type { Meta, StoryObj } from '@storybook/react-vite';
import { RankingItem } from './RankingItem';

const meta = {
  title: 'Componentes/Conteúdo/RankingItem',
  component: RankingItem,
  args: { position: 1, title: 'Título do item', detail: 'Detalhe do item' },
  render: (args) => (
    <div className="sb-canvas">
      <ol className="sb-w480" style={{ padding: 0, margin: 0 }}>
        <RankingItem {...args} onMoveDown={() => {}} />
      </ol>
    </div>
  ),
} satisfies Meta<typeof RankingItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const TodosOsEstados: Story = {
  render: () => (
    <div className="sb-canvas">
      <ol className="sb-w480" style={{ padding: 0, margin: 0, display: 'grid', gap: 8 }}>
        <RankingItem position={1} title="Primeiro da lista" detail="Detalhe" onMoveDown={() => {}} />
        <RankingItem position={2} title="Sendo arrastado" detail="Detalhe" dragging onMoveUp={() => {}} onMoveDown={() => {}} />
        <RankingItem position={3} title="Um título muito longo que precisa ser cortado com reticências" onMoveUp={() => {}} />
      </ol>
    </div>
  ),
};
