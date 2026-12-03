import { render, screen } from '@testing-library/react';
import { axe } from '../../test/axe';
import { Button } from '../Button/Button';
import { ResultItem } from '../ResultItem/ResultItem';
import { SearchSection } from './SearchSection';

describe('SearchSection', () => {
  it('dá nome à seção pelo título e mostra itens e rodapé', () => {
    render(
      <SearchSection title="Itens" footer={<Button>Ver mais</Button>}>
        <ul>
          <ResultItem title="Primeiro" />
        </ul>
      </SearchSection>,
    );
    expect(screen.getByRole('region', { name: 'Itens' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Itens' })).toBeInTheDocument();
    expect(screen.getByRole('listitem')).toHaveTextContent('Primeiro');
    expect(screen.getByRole('button', { name: 'Ver mais' })).toBeInTheDocument();
  });

  it('aceita outro nível de título', () => {
    render(
      <SearchSection title="Itens" headingLevel={3}>
        nada
      </SearchSection>,
    );
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument();
  });

  it('não tem violações de acessibilidade', async () => {
    const { container } = render(
      <SearchSection title="Itens">
        <ul>
          <ResultItem title="Primeiro" href="/um" />
          <ResultItem title="Segundo" onSelect={() => {}} />
        </ul>
      </SearchSection>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
