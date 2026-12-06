# Orbe — Tela de Extrato

Tela de **Extrato** da Orbe, uma conta digital desenvolvida como projeto Fintech na FIAP.
Ela mostra o saldo disponível, um resumo de entradas e saídas do mês e a lista de movimentações da conta, com filtros por período, busca, situação de cada lançamento e paginação.

## Como abrir

Basta abrir o arquivo **`index.html`** no navegador (duplo clique).
O CSS já está gerado em `css/style.css`. Não é preciso instalar nada nem estar conectado à internet.

## Tecnologias

- **HTML5** semântico (`index.html`)
- **Tailwind CSS 3** para o layout e a estilização
- Sem JavaScript

## Estrutura

```
orbe-extrato/
├── index.html          # a tela (só HTML)
├── css/
│   └── style.css       # CSS final gerado pelo Tailwind (usado pelo index.html)
├── src/
│   └── input.css       # CSS fonte: diretivas do Tailwind + componentes do padrão Orbe
├── img/
│   └── favicon.svg     # ícone da aba
├── tailwind.config.js  # cores, fonte e tema da identidade visual Orbe
└── package.json        # script para gerar o CSS
```

## Identidade visual

| Elemento        | Padrão                                                     |
|-----------------|------------------------------------------------------------|
| Azul-marinho    | `#0e1a3d`: menu lateral e card de saldo                  |
| Azul Orbe       | `#2856f4`: ações, item ativo e filtros selecionados      |
| Fundo           | `#f4f6fb`                                                  |
| Bordas          | `#e2e6ed`, cantos arredondados (`rounded-2xl` nos cards)  |
| Status          | Verde (concluído), âmbar (agendado), vermelho (estornado)  |
| Fonte           | Inter (com fonte do sistema como reserva)                 |

Os componentes que se repetem (`.card`, `.badge`, `.chip`, `.nav-link`, `.page-btn`, `.search`) ficam em `src/input.css`, escritos com `@apply` do Tailwind.

## Responsividade

- **Computador (≥ 1024px):** menu lateral fixo, três cards de resumo lado a lado e tabela completa.
- **Tablet (≥ 768px):** o menu vai para o topo e a tabela esconde a coluna Categoria.
- **Celular:** o menu vira uma barra rolável e cada lançamento vira um item de lista, com valor e situação à direita.

## Gerar o CSS novamente (opcional)

Só é necessário se você alterar o HTML ou o `src/input.css`:

```bash
npm install
npm run build
```
