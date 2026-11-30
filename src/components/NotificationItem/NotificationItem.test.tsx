import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { axe } from '../../test/axe';
import { BoardColumn } from '../BoardColumn/BoardColumn';
import { Counter } from '../Counter/Counter';
import { CoverCard } from '../CoverCard/CoverCard';
import { IconLink } from '../IconLink/IconLink';
import { ItemCard } from '../ItemCard/ItemCard';
import { SegmentedControl } from '../SegmentedControl/SegmentedControl';
import { TabBar } from '../TabBar/TabBar';
import { NotificationItem } from './NotificationItem';

describe('Counter', () => {
  it('mostra o número e corta acima do máximo', () => {
    const { rerender } = render(<Counter value={3} />);
    expect(screen.getByText('3')).toBeInTheDocument();
    rerender(<Counter value={150} />);
    expect(screen.getByText('99+')).toBeInTheDocument();
  });
  it('com label, lê o nome acessível', () => {
    render(<Counter value={2} label="2 não lidas" />);
    expect(screen.getByRole('img', { name: '2 não lidas' })).toBeInTheDocument();
  });
});

describe('IconLink', () => {
  it('é um link com nome acessível e contador', async () => {
    const { container } = render(<IconLink icon="notifications" label="Notificações, 4 não lidas" href="/n" badge={4} />);
    expect(screen.getByRole('link', { name: 'Notificações, 4 não lidas' })).toHaveAttribute('href', '/n');
    expect(screen.getByText('4')).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });
  it('sem contador não mostra número', () => {
    render(<IconLink icon="notifications" label="Notificações" href="/n" badge={0} />);
    expect(screen.queryByText('0')).toBeNull();
  });
});

describe('TabBar com contador e link próprio', () => {
  it('mostra o número no item e usa o componente de link', () => {
    const Custom = ({ children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
      <a data-custom="sim" {...props}>
        {children}
      </a>
    );
    render(<TabBar label="Navegação" linkComponent={Custom} items={[{ label: 'Notificações', icon: 'notifications', href: '/n', badge: 5, badgeLabel: '5 não lidas' }]} />);
    const link = screen.getByRole('link', { name: /Notificações/ });
    expect(link).toHaveAttribute('data-custom', 'sim');
    expect(screen.getByRole('img', { name: '5 não lidas' })).toBeInTheDocument();
  });
});

describe('BoardColumn e ItemCard', () => {
  it('o rodapé aparece depois dos itens', () => {
    render(
      <BoardColumn title="Zerado" count={24} footer={<a href="/todos">Ver todos os 24 jogos</a>}>
        <ItemCard title="Hades" tags={[{ label: 'Rogue' }]} tagsLabel="Coleções" />
      </BoardColumn>,
    );
    expect(screen.getByRole('link', { name: 'Ver todos os 24 jogos' })).toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'Coleções' })).toBeInTheDocument();
  });
});

describe('CoverCard', () => {
  it('mostra título, apoio e nota', async () => {
    const { container } = render(<CoverCard title="Elden Ring" detail="Zerado em mar/2026" rating={4} src="/c.jpg" />);
    expect(screen.getByText('Elden Ring')).toBeInTheDocument();
    expect(screen.getByText('Zerado em mar/2026')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Nota 4 de 5' })).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('SegmentedControl', () => {
  function Demo() {
    const [value, setValue] = useState<'grade' | 'lista'>('grade');
    return (
      <SegmentedControl
        label="Visualização"
        value={value}
        onChange={setValue}
        options={[
          { value: 'grade', label: 'Grade', icon: 'apps' },
          { value: 'lista', label: 'Lista', icon: 'menu' },
        ]}
      />
    );
  }
  it('troca por clique e pelas setas', async () => {
    const user = userEvent.setup();
    const { container } = render(<Demo />);
    expect(screen.getByRole('radio', { name: 'Grade' })).toBeChecked();
    await user.click(screen.getByRole('radio', { name: 'Lista' }));
    expect(screen.getByRole('radio', { name: 'Lista' })).toBeChecked();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('radio', { name: 'Grade' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Grade' })).toHaveFocus();
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('NotificationItem', () => {
  it('com href vira link; não lida tem o ponto', async () => {
    const { container } = render(
      <NotificationItem avatar={<span>A</span>} message={<><strong>Ana</strong> curtiu seu post</>} excerpt="Zerei" time="há 2 h" unread href="/post/1" />,
    );
    expect(screen.getByRole('link', { name: /Ana curtiu seu post/ })).toHaveAttribute('href', '/post/1');
    expect(screen.getByRole('img', { name: 'Não lida' })).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });
  it('lida não tem o ponto', () => {
    render(<NotificationItem avatar={<span>A</span>} message="Ana seguiu você" time="ontem" />);
    expect(screen.queryByRole('img', { name: 'Não lida' })).toBeNull();
  });
});
