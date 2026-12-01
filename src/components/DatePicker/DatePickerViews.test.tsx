import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { axe } from '../../test/axe';
import { ActivityPost } from '../ActivityPost/ActivityPost';
import { Comment } from '../Comment/Comment';
import { DateField } from '../DateField/DateField';
import { Post } from '../Post/Post';
import { DatePicker } from './DatePicker';
import { maskDate } from './dates';

const TODAY = new Date(2026, 10, 30);

describe('maskDate', () => {
  it('põe as barras enquanto digita e corta em 8 dígitos', () => {
    expect(maskDate('1')).toBe('1');
    expect(maskDate('10')).toBe('10');
    expect(maskDate('100')).toBe('10/0');
    expect(maskDate('1005')).toBe('10/05');
    expect(maskDate('10051995')).toBe('10/05/1995');
    expect(maskDate('100519951')).toBe('10/05/1995');
  });
  it('colar com ou sem barras dá o mesmo resultado; letras saem', () => {
    expect(maskDate('10/05/1995')).toBe('10/05/1995');
    expect(maskDate('10-05-1995')).toBe('10/05/1995');
    expect(maskDate('a1b0')).toBe('10');
  });
  it('apagar só a barra apaga também o dígito antes dela', () => {
    expect(maskDate('10/051995', '10/05/1995')).toBe('10/01/995'); // apagou a 2ª barra: sai o "5" antes dela
    expect(maskDate('1005/1995', '10/05/1995')).toBe('10/51/995'); // apagou a 1ª barra: sai o "0" antes dela
    expect(maskDate('10/05', '10/05/')).toBe('10/05');
    expect(maskDate('10', '10/0')).toBe('10');
    expect(maskDate('100', '10/0')).toBe('10'); // apagou a barra de "10/0": sai o "0" antes dela
    expect(maskDate('10/0', '10/05')).toBe('10/0');
    expect(maskDate('1005', '10/05')).toBe('10/5'); // apagou a barra: sai o "0" do dia
  });
});

describe('DateField com máscara', () => {
  it('digitar só números vira DD/MM/AAAA e chama onChange com a data', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<DateField label="Data de nascimento" onChange={onChange} />);
    const field = screen.getByRole('textbox', { name: 'Data de nascimento' });
    await user.type(field, '10051995');
    expect(field).toHaveValue('10/05/1995');
    expect(onChange).toHaveBeenLastCalledWith(new Date(1995, 4, 10));
    await user.type(field, '{Backspace}{Backspace}{Backspace}{Backspace}{Backspace}');
    expect(field).toHaveValue('10/0');
  });
});

describe('DatePicker: meses e anos', () => {
  it('o título alterna Dias → Meses → Anos; escolher ano e mês volta aos dias', async () => {
    const user = userEvent.setup();
    render(<DatePicker today={TODAY} />);
    await user.click(screen.getByRole('button', { name: /novembro 2026/i }));
    expect(screen.getByRole('group', { name: '2026' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /2026\. Escolher ano/ }));
    expect(screen.getByRole('group', { name: '2016 – 2027' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Anos anteriores' }));
    await user.click(screen.getByRole('button', { name: 'Anos anteriores' }));
    await user.click(screen.getByRole('button', { name: '1995' }));
    await user.click(screen.getByRole('button', { name: 'maio 1995' }));
    expect(screen.getByRole('grid', { name: 'maio 1995' })).toBeInTheDocument();
  });

  it('abre na vista de anos, perto de 16 anos atrás, e as setas andam na grade', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <DatePicker today={TODAY} initialView="years" initialFocus={(today) => new Date(today.getFullYear() - 16, today.getMonth(), 1)} />,
    );
    expect(screen.getByRole('group', { name: '2004 – 2015' })).toBeInTheDocument();
    screen.getByRole('button', { name: '2010' }).focus();
    await user.keyboard('{ArrowUp}');
    expect(screen.getByRole('button', { name: '2007' })).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(screen.getByRole('group', { name: '2007' })).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('com uma data escolhida, abre nos dias e marca o ano e o mês escolhidos', async () => {
    const user = userEvent.setup();
    render(<DatePicker today={TODAY} value={new Date(1995, 4, 10)} initialView="years" />);
    expect(screen.getByRole('grid', { name: 'maio 1995' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /maio 1995/ }));
    expect(screen.getByRole('button', { name: 'maio 1995' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('respeita maxDate também nos meses e anos', async () => {
    const user = userEvent.setup();
    render(<DatePicker today={TODAY} maxDate={new Date(2010, 5, 15)} initialFocus={new Date(2010, 5, 1)} initialView="months" />);
    expect(screen.getByRole('button', { name: 'junho 2010' })).toBeEnabled();
    expect(screen.getByRole('button', { name: 'julho 2010' })).toBeDisabled();
    await user.click(screen.getByRole('button', { name: /2010\. Escolher ano/ }));
    expect(screen.getByRole('button', { name: '2011' })).toBeDisabled();
  });

  it('controlado continua funcionando', async () => {
    function Demo() {
      const [value, setValue] = useState<Date | null>(null);
      return <DatePicker today={TODAY} value={value} onChange={setValue} />;
    }
    const user = userEvent.setup();
    render(<Demo />);
    await user.click(screen.getByRole('button', { name: /segunda-feira, 30 de novembro de 2026/i }));
    expect(screen.getByRole('button', { name: /segunda-feira, 30 de novembro de 2026/i }).closest('td')).toHaveAttribute('aria-selected', 'true');
  });
});

describe('avatar que leva ao perfil', () => {
  it('Post, ActivityPost e Comment: o avatar é link, fora do Tab e escondido do leitor de tela', async () => {
    const { container } = render(
      <>
        <Post author="Ana Souza" authorHref="/perfil/ana">
          Oi
        </Post>
        <ActivityPost author="Bia Lima" authorHref="/perfil/bia" phrase="Zerou" game={<span>Hades</span>} />
        <Comment author="Caio Reis" authorHref="/perfil/caio">
          Boa
        </Comment>
      </>,
    );
    const links = container.querySelectorAll('a.nds-avatar-link');
    expect([...links].map((link) => link.getAttribute('href'))).toEqual(['/perfil/ana', '/perfil/bia', '/perfil/caio']);
    for (const link of links) {
      expect(link).toHaveAttribute('tabindex', '-1');
      expect(link).toHaveAttribute('aria-hidden', 'true');
    }
    expect(await axe(container)).toHaveNoViolations();
  });

  it('sem authorHref, o avatar não é link', () => {
    const { container } = render(<Post author="Ana Souza">Oi</Post>);
    expect(container.querySelector('a.nds-avatar-link')).toBeNull();
  });
});
