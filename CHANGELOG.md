# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). Versionamento [semântico](https://semver.org/lang/pt-BR/).

## [0.24.1] - 2026-12-29

### Corrigido
- `RankingItem`: título longo não espreme mais os botões (setas alinhadas entre as linhas); a alça ganhou área de toque maior e não rola a página.

## [0.24.0] - 2026-12-29

### Adicionado
- `Callout` (Figma: **Chamada**): convite em destaque com sobretítulo, título, descrição e uma ação.
- `RankingItem` (Figma: **Linha de ranking**): item de lista ordenável com alça, posição, capa, texto e botões de subir e descer. O arrastar fica com o produto.
- `CoverChoice` (Figma: **Escolha por capa**): opção grande com capa 3:4 e título de uma linha.
- Ícone `drag-indicator`.

## [0.23.0] - 2026-12-03

### Adicionado
- `SearchDropdown` (Figma: **Lista suspensa da busca**): campo de busca com a prévia dos resultados abaixo. Fecha com Esc, clique fora ou saída do foco; as setas andam entre o campo e os itens; `status` anuncia carregamento ou lista vazia.
- `SearchSection` (Figma: **Seção de resultados**): bloco de resultados com título e rodapé, para a lista suspensa e para páginas de resultados.
- `ResultItem`: `href`, `onSelect` e `linkComponent` tornam a capa e os textos um link ou botão, separado da ação.
- `SuggestedAccount`: `linkComponent`.

## [0.22.0] - 2026-11-30

### Adicionado
- `Skeleton` (Figma: **Esqueleto**): espaço reservado enquanto o conteúdo carrega, nas formas texto, bloco e círculo. Pulsa devagar; fica parado com "reduzir movimento".
- `DatePicker`: vistas de **meses** e **anos** (Figma: Seletor de data, Vista = Dias, Meses, Anos). O título vira botão e alterna Dias → Meses → Anos; escolher o ano leva aos meses, e o mês leva aos dias. Novas props: `initialView` e `initialFocus` (data ou função de "hoje"), além dos rótulos de navegação.
- `Post`, `ActivityPost` e `Comment`: `authorHref` e `linkComponent` deixam o avatar clicável (leva ao perfil). O link fica fora do Tab e escondido do leitor de tela, porque o nome já é o mesmo link.
- `maskDate` (interno): máscara DD/MM/AAAA.

### Alterado
- `DateField`: **máscara DD/MM/AAAA** enquanto digita (as barras entram sozinhas; apagar uma barra apaga o dígito antes dela); `calendarProps` aceita `initialView` e `initialFocus`.
- `GroupedTags` e `Post`: nome de jogo longo não alarga mais o post; o `MediaTag` corta com reticências e mostra o nome completo no `title`. O título do jogo no `ActivityPost` vai até 2 linhas.

## [0.21.0] - 2026-11-30

### Adicionado
- **Movimento** (`styles/motion.css`, Figma: coleção **Motion** do Foundations, modos Expressivo e Standard): tokens do sistema de física de movimento do Material Design 3, em curvas para a web. `--nds-motion-{spatial|effects}-{fast|default|slow}` (curva) e `-duration`. Esquema padrão expressivo; `data-motion="standard"` troca o esquema. Com `prefers-reduced-motion`, o movimento de espaço termina na hora.
- Página **Fundamentos/Movimento** no Storybook, com demonstração dos tokens.

### Alterado
- Movimento nos componentes: Button, IconButton, Tag, SegmentedControl e TabBar (cor no hover e encolhida ao pressionar); Menu e Modal (entrada; no celular, sobem como folha); Toast (entrada); Switch, Checkbox e Radio (mola na marcação); Counter (entra de novo a cada número); SpoilerGuard (desfoque sai aos poucos); Tabs, Link, Card, NotificationItem e Thumbnail.
- `Switch`: a transição fixa de 120 ms deu lugar aos tokens.

## [0.20.0] - 2026-11-30

### Adicionado
- `Counter` (Figma: **Contador**): número de itens novos em destaque; acima de 99 mostra "99+". `label` dá o nome acessível.
- `IconLink` (Figma: **Ícone com contador** no botão de ícone): link com cara de botão de ícone, com `badge` opcional, `current` e `linkComponent` para usar o link do framework.
- `CoverCard` (Figma: **Card de capa**): item em grade com capa 3:4, título em até 2 linhas, apoio e nota.
- `SegmentedControl` (Figma: **Seletor de visualização**): escolha entre poucas visualizações (grade e lista), com ícone opcional e setas do teclado.
- `NotificationItem` (Figma: **Item de notificação**): avatar, frase, trecho, quando e estado não lida; com `href`, a linha inteira é link.

### Alterado
- `TabBar`: `badge` e `badgeLabel` por item (contador sobre o ícone) e `linkComponent` para os links.
- `BoardColumn`: `footer` depois dos itens (Figma: Estado = Com mais jogos), para o link "Ver todos".
- `ItemCard`: `tagsLabel` dá o nome acessível da lista de etiquetas (padrão "Tags").

## [0.19.0] - 2026-11-27

### Adicionado
- `MediaHero` (Figma: **Cabeçalho de mídia**): cabeçalho de página de mídia (jogo, filme, livro). `backgroundSrc` com degradê para a cor da página (sem ela, cor sólida), `cover`, `title` (`h1` por padrão), `meta`, `badges`, `credits` e `actions`. Conteúdo numa coluna de até 1040 px; empilha em telas estreitas.
- `DataList` e `DataRow` (Figma: **Linha de dado**): pares rótulo e valor com divisor. Linha sem valor não aparece.
- `Thumbnail` (Figma: **Miniatura**): imagem 16:9 de galeria. `spoiler` protege com o `SpoilerGuard`; `onOpen` transforma a miniatura em botão para abrir a imagem inteira.

## [0.18.0] - 2026-11-17

### Adicionado
- `ActivityPost` (Figma: **Post de atividade**): post gerado por uma atividade do Game Shelf. Autor, `phrase` ("Zerou", "Começou a jogar"...), `note` opcional, `excerpt` (trecho de review) ou `media` (screenshot), card do jogo e `actions`.
- `ActivityGame` (Figma: **Jogo clicável**): card do jogo com capa, título, `meta`, `detail` (tempo e nota, só quando informados) e `badge` de status. Vira link quando recebe `href`.

## [0.17.0] - 2026-11-17

### Adicionado
- `Comment` (Figma: **Comentário**): comentário com avatar, autor, texto e ações (curtir com contador, ação de texto e menu). `reply` recua a resposta. `status`: `default` (Padrão e Curtido, via `liked`), `hidden` (só o aviso), `hidden-owner` (aviso pequeno, texto esmaecido e ações) e `deleted` (só o aviso, sem ações).
- Ícone `favorite-fill` (coração preenchido), da biblioteca Icons.
- `PostAction` ganha `pressedIcon`: ícone mostrado quando `pressed` está ligado. Ligado, o contador também fica em negrito e na cor primária.

## [0.16.0] - 2026-11-16

### Adicionado
- `MentionList` (Figma: **Sugestões de jogo (@)**): lista de sugestões que abre abaixo de um campo de texto quando a pessoa digita um gatilho como "@". Só apresenta: o campo cuida do teclado e aponta para a opção ativa com `aria-activedescendant={getMentionOptionId(id, activeIndex)}`. Itens com miniatura, texto e detalhe; linha de dica e mensagem de lista vazia opcionais.
- `GroupedTags` (Figma: **Marcas agrupadas**): itens em linhas por grupo, cada linha com um divisor em cima e um selo opcional no começo. Pensado para o `tagsAfter` do `Post` (o primeiro divisor separa o texto do primeiro grupo).
- `PostComposer` ganha `suggestions` (lista de sugestões abaixo do campo), `attachments` (itens entre o campo e a barra de ações), `inputRef` (referência do campo, para ler e mudar o cursor) e `inputProps` (teclado, cursor e ARIA do campo).

## [0.15.0] - 2026-11-13

### Adicionado
- `ButtonLink` (Figma: **Botão**): link com a aparência do `Button` (mesmas variantes e tamanhos), para ações que levam a outra página. É um `<a>` de verdade; não aninhe um `Button` em um link.
- `PageFooter` (Figma: **Rodapé da página**): rodapé com linha de atribuição e links institucionais separados por ponto, só texto, centralizado.
- `SuggestedAccount` ganha `href` (e `linkLabel`): avatar e nomes viram um só link; a `action` fica fora do link.
- `ProfileSummary` ganha `href` (e `linkLabel`): avatar e nome viram um só link. A documentação de `stats` corrigida: passe os `<Stat>` soltos (o componente já cria o `<dl>`).
- `Post` ganha `tagsAfter`: selos **depois do conteúdo** (depois da mídia, antes das ações), como rodapé do post. `tags` continua antes do texto.

## [0.14.0] - 2026-11-13

### Adicionado
- `MediaTag` (Figma: **Marca de jogo**): etiqueta com miniatura e nome; com `href` vira um link.
- `PostComposer` ganha `canSubmit`: habilita ou barra o botão de enviar por conta de quem usa (por exemplo, aceitar o envio só com imagem).
- `Post` ganha `authorLink`: troca o texto do nome por outro conteúdo, normalmente um link para o perfil.

## [0.13.2] - 2026-11-12

### Corrigido
- `BoardColumn` com `maxHeight`: a lista não prende mais a rolagem (sem `overscroll-behavior`). No celular, quando a lista chega ao começo ou ao fim, o gesto vertical rola a página.

## [0.13.1] - 2026-11-12

### Corrigido
- `BoardColumn` com `maxHeight`: o gesto horizontal que começa em cima de um card voltou a rolar o carrossel de colunas no celular (o `overscroll-behavior` da lista agora prende só o eixo vertical).

## [0.13.0] - 2026-11-12

### Adicionado
- `BoardColumn` ganha `maxHeight` (Figma: **Kanban com muitos jogos**): altura máxima da coluna; passando dela, o cabeçalho fica parado e só a lista rola (com foco do teclado). O item cortado no fim sugere que há mais. Sem `maxHeight`, nada muda.

## [0.12.0] - 2026-11-12

### Adicionado
- `SearchField` ganha `onClear` e `clearLabel`: botão **X** que limpa o campo (aparece só quando há texto, em campo controlado) e devolve o foco.
- `Modal` ganha `closeOnBackdropClick` (padrão `false`).

### Alterado
- **Comportamento:** `Modal` não fecha mais ao clicar no fundo escurecido; fecha no X, no Esc e nos botões do rodapé. Quem quiser o comportamento antigo passa `closeOnBackdropClick`.

## [0.11.0] - 2026-11-12

### Adicionado
- `BoardColumn` ganha `action`: espaço no cabeçalho, depois da contagem, para um botão da coluna (por exemplo, "Adicionar jogo").
- `Cover` ganha `positionY` (0 a 100, padrão 50): enquadramento vertical da imagem de capa, para o produto deixar a pessoa posicionar a imagem.

## [0.10.0] - 2026-11-11

### Adicionado
- `ScreenshotField` (Figma: **Área de screenshot**): área para enviar uma imagem, com prévia, "Trocar imagem" e "Remover imagem", estado de envio, texto de ajuda e erro. Só aceita JPG, PNG e WebP no seletor; o envio em si é de quem usa.
- `SpoilerGuard`: esconde um conteúdo com spoiler (imagem ou texto) atrás de um aviso e do botão "Mostrar". Escondido, o conteúdo fica desfocado e fora do alcance de leitor de tela e de foco.

## [0.9.0] - 2026-11-11

### Adicionado
- `Tag` ganha a prop `color` (Figma: **Cor**): Neutro (padrão), Vinho, Petróleo, Oliva, Rosa e Céu. Usa os tokens de bloco e de acento.
- `ColorPicker` (Figma: **Seletor de cor**): escolha única entre as 6 cores de tag, com o nome de cada cor para leitor de tela e setas do teclado. Exporta `COLOR_LABELS`.
- `ItemCard` ganha `tags` (Figma: **Tags** no Card de jogo): etiquetas só de leitura, com cor, abaixo da nota.

## [0.8.0] - 2026-11-11

### Adicionado
- `MonthYearField` (Figma: **Campo de mês/ano**): data só com mês e ano, em dois campos que podem ficar vazios. Com `name`, envia `<name>Month` e `<name>Year`.
- `DurationField` (Figma: **Campo de tempo**): tempo em horas e minutos (minutos até 59). Com `name`, envia `<name>Hours` e `<name>Minutes`.
- `Button` ganha as variantes `danger` (Perigo) e `danger-ghost` (Perigo fantasma), para ações destrutivas. Usam os tokens de status de erro; o sistema ainda não tem tokens próprios de ação de perigo.
- `Tabs`: `filled` em cada aba (Figma: **Preenchido**) mostra um ponto e avisa o leitor de tela ("preenchida").

## [0.7.0] - 2026-11-11

### Adicionado
- `Toast` (Figma: **Toast**): aviso temporário de uma ação, em Informação, Sucesso ou Erro, com botão de fechar opcional (`onClose`). Só desenha o aviso; posição e fechamento automático ficam com quem usa.
- `Menu` e `MenuOption`: botão que abre uma lista de ações. Fecha com Esc, clique fora ou ao escolher uma opção; setas, Home e End percorrem as opções. `MenuOption` aceita ícone e `danger` (ação destrutiva).
- `ResultItem` (Figma: **Resultado de jogo**): linha de resultado de busca com capa, título, apoio e uma ação à direita (botão ou selo de status).
- `Menu` vira folha presa embaixo da tela em telas estreitas (até 640 px), sem ser cortado por áreas com rolagem.
- `ChoiceCard` (Figma: **Opção de status**): escolha única em formato de cartão, com título e descrição.

## [0.6.0] - 2026-11-10

### Adicionado
- `Cover` (Figma: **Capa**): faixa de capa de página ou perfil. Cor sólida por padrão, `src` para a imagem e `placeholder` para o espaço da imagem. 200 px de altura no desktop e 120 px em telas estreitas (até 640 px).
- `ItemCard` (Figma: **Card de jogo**): item compacto com miniatura, título, apoio e nota opcional (1 a 5).
- `BoardColumn` (Figma: **Coluna do Game Shelf**): coluna de quadro kanban, com título, contagem total, itens em lista e mensagem de coluna vazia.
- `Modal` (Figma: **Modal cabeçalho** e **Modal rodapé**): diálogo sobre o conteúdo com o `<dialog>` nativo (foco preso, Esc e clique no fundo chamam `onClose`). Em telas estreitas ocupa a tela inteira.
- `TopBar`: variáveis opcionais `--nds-top-bar-content-width` e `--nds-top-bar-gutter` para alinhar a marca e as ações às bordas da coluna de conteúdo da página (a barra continua em largura total, com a borda inferior de ponta a ponta). Sem elas, as laterais seguem em 60 px, como antes.
- Ícone `edit` (lápis).
- `Stat` ganha a prop `emphasis` (Figma: **Destaque**): `primary` (padrão, igual ao de antes) e `secondary`, com número menor (`lead`), leve e em cor secundária, para contadores de apoio. No Figma, o Stat virou um conjunto de variantes.

## [0.5.0] - 2026-11-09

### Adicionado
- Tokens semânticos de **Layout** (coleção Layout do Foundations no Figma): `--nds-space-gap-*` e `--nds-space-inset-*` (xs a 5xl, 4 a 96 px), `--nds-radius-default` e `--nds-radius-round`, `--nds-stroke-default`, `--nds-stroke-focus` e `--nds-stroke-emphasis`, `--nds-size-nav-height`. Todos apontam para os primitivos de Dimensions.
- Teste de camadas (`src/styles/tokens.test.ts`): barra primitivos de Dimensions em componentes, histórias e docs.
- `TextField` com ícone no fim do campo: prop `trailingIcon`. No Figma, o Campo de texto ganhou o booleano **Trailing** e a troca **Ícone trailing** (padrão `icon/visibility`, 20 px, cor secundária; desabilitado na cor de desabilitado) nas 10 variantes. Para mostrar/ocultar senha, passe um `<IconButton size="sm" />` com nome acessível e `aria-pressed`. Histórias `ComIconeTrailing` e `Senha`.

### Alterado
- Todos os componentes, histórias e docs passam a usar os tokens semânticos de Layout. Nenhuma mudança visual: os valores são os mesmos.
- A página "Espaço e forma" do Storybook mostra os tokens semânticos e o primitivo de origem de cada um.
- Regra de camadas: Primitives, depois Foundations, depois componentes. Os primitivos de Dimensions ficam só em `tokens.css`, como origem dos tokens de Layout.

- **Quebra:** `TextField` troca a prop `endSlot` por `trailingIcon`, alinhada ao Figma (o `endSlot` nasceu só no código). `DateField` já usa a nova prop. Nenhum produto consome o pacote ainda.

### Removido da API de uso
- Quem consome o pacote não deve mais usar `--nds-space-N`, `--nds-radius-none|full`, `--nds-stroke-hairline|strong` nem `--nds-layout-nav-height`. Os nomes continuam existindo em `tokens.css`, mas são primitivos: use os de Layout.

## [0.4.0] - 2026-11-09

### Adicionado
- `Button` aceita ícone antes e depois do texto: props `leadingIcon` e `trailingIcon` (um `<Icon>` ou `<Logo>`). No Figma são os booleanos **Lead** e **Trailing**, com as trocas **Ícone lead** e **Ícone trailing**, nas 32 variantes do Botão. Espaço de 8 px (`space/2`) entre ícone e texto; ícone de 20 px no médio e 16 px no pequeno, herdando a cor do texto (inclusive hover e desabilitado).
- História `ComIcones` no Storybook, com o caso de logo de marca.

## [0.3.0] - 2026-11-09

### Adicionado
- Ícone `visibility-off` (olho riscado), par do `visibility`, para alternar mostrar/ocultar senha.
- Componente `Logo` com o logo `google` (G colorido, cores fixas), vindo de `logo/google` no arquivo Icons do Figma. Logos de marca ficam separados dos ícones porque não herdam a cor do texto.
- `scripts/import-icons.mjs` passa a importar `logo-<nome>.svg` para `src/components/Logo/logos.json`, guardando o `fill` de cada path.

## [0.2.0] - 2026-11-04

### Adicionado
- Componentes que faltavam do Figma: `IconButton`, `Badge`, `TextArea`, `Select`, `DateField`, `DatePicker`, `Rating`, `Radio`, `Switch`, `Tag`, `Avatar`, `MenuItem`, `Tabs`, `TopBar`, `MobileTopBar`, `TabBar`, `SearchField`, `Card`, `Stat`, `ProfileSummary`, `SuggestedAccount`, `Promo`, `PostComposer`, `Post` e `PostAction`.
- Storybook com tema próprio (marca NogasDS), página de Introdução e Fundamentos (Cor, Tipografia, Espaço e forma); histórias agrupadas como as páginas do Figma.
- 29 ícones (eram 16) e `scripts/import-icons.mjs` para importar SVGs do Figma.
- Workflow de release: confere tag, versão e CHANGELOG, roda a verificação e cria a release no GitHub.

### Alterado
- O bundle começa com `"use client"` (necessário no Next.js App Router) e o pacote declara `engines.node >= 20`.
- Os dados dos ícones passam para `icons.json`.

### Corrigido
- O ícone `check-circle` tinha um erro de digitação em um ponto do traçado.

## [0.1.0] - 2026-11-04

Primeira entrega.

### Adicionado
- Tokens como variáveis CSS: Semantic (tema escuro padrão e claro), Dimensions e os 13 text styles de Inter.
- Componentes: `Button`, `TextField`, `Checkbox`, `CodeField`, `Banner`, `Link` e `Icon` (subconjunto da biblioteca de ícones).
- Catálogo no Storybook, testes (Vitest, Testing Library, jest-axe) e CI de verificação em pull request.
