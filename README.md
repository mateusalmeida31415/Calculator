# Calculator

> Calculadora desenvolvida com Angular, com foco em reatividade, comunicação bidirecional entre componentes e reutilização de elementos da interface.

![Angular](https://img.shields.io/badge/Angular-DD0031?style=flat-square&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![Math.js](https://img.shields.io/badge/Math.js-333333?style=flat-square)

## Sobre o projeto

O Calculator é uma aplicação front-end que permite construir e avaliar expressões matemáticas por meio de uma interface inspirada no Neumorphism. O projeto foi desenvolvido como exercício prático de Angular moderno, com o objetivo de aplicar conceitos do framework em uma aplicação funcional e de baixa complexidade.

Além das operações matemáticas, a aplicação explora o compartilhamento reativo do estado do visor e a criação de componentes reutilizáveis com diferentes variantes visuais.

## Demonstração

![Interface do Calculator](./assets/preview.png)

## Funcionalidades

- Construção de expressões matemáticas por meio de um teclado virtual.
- Operações de adição, subtração, multiplicação e divisão.
- Entrada de números decimais.
- Avaliação de expressões respeitando a precedência dos operadores.
- Limpeza completa do visor (`AC`) e remoção do último caractere (`C`).
- Inversão do último sinal `+` ou `-` da expressão (`±`), com limitações para números isolados.
- Exibição de `ERROR!` quando a avaliação da expressão lança uma exceção.
- Layout com dimensionamento responsivo e estilo visual neumórfico.

## Tecnologias

| Tecnologia | Finalidade                                        |
| ---------- | ------------------------------------------------- |
| Angular    | Estrutura da aplicação, componentes e reatividade |
| TypeScript | Tipagem, contratos de dados e lógica de interação |
| Math.js    | Avaliação de expressões matemáticas               |
| HTML e CSS | Semântica, estilização e responsividade           |

## Arquitetura

O projeto utiliza componentes standalone, organizados por funcionalidade e responsabilidade.

```text
src/
├── app/
│   ├── calculator/
│   │   ├── calculator-display/
│   │   ├── calculator-keypad-body/
│   │   ├── calculator-page.ts
│   │   ├── calculator-page.html
│   │   └── calculator-page.css
│   ├── components/
│   │   └── button-digit/
│   ├── app.config.ts
│   ├── app.ts
│   ├── app.html
│   └── app.css
├── index.html
├── main.ts
└── styles.css
```

| Componente | Responsabilidade |
| --- | --- |
| `CalculatorPage` | Composição da página e gerenciamento do estado do visor |
| `CalculatorDisplay` | Exibição da expressão em edição ou do resultado |
| `CalculatorKeypadBody` | Entrada, edição e avaliação de expressões matemáticas |
| `ButtonDigit` | Botão reutilizável com variantes visuais |

### Fluxo de dados

```mermaid
flowchart TD
    P[CalculatorPage] -->|display| D[CalculatorDisplay]
    P <-->|display: model| K[CalculatorKeypadBody]
    K -->|Configuração e conteúdo| B[ButtonDigit]
    B -->|click| K
    K -->|evaluate| M[Math.js]
    M -->|Resultado| K
```

A página mantém o valor do visor em um Signal. O teclado utiliza `model.required()` e a vinculação bidirecional `[(display)]` para receber e atualizar esse estado. O visor recebe o valor por um input unidirecional, refletindo as alterações realizadas pelo teclado.

## Aprendizados

### Angular

| Conceito | Aplicação prática |
| --- | --- |
| `signal()` | Estado do visor e configuração das teclas utilitárias |
| `set()` e `update()` | Substituição e atualização do valor do visor |
| `model.required()` | Contrato de entrada obrigatório com comunicação bidirecional |
| `input()` | Recebimento do valor do visor e configuração das variantes dos botões |
| Two-way binding | Sincronização do estado entre a página e o teclado com `[(display)]` |
| `@if`, `@else if` e `@for` | Renderização condicional e repetição das teclas |
| Property, event e class binding | Vinculação de propriedades, eventos de clique e classes CSS |
| `ng-content` | Projeção do conteúdo das teclas no componente de botão |
| `host` | Configuração de atributos e classes dinâmicas |
| Seletores por atributo | Componente aplicado ao elemento nativo `button` com `button[appDigit]` |

### TypeScript e engenharia de software

- Tipagem de valores e parâmetros com tipos genéricos e union types (`string | number`).
- Construção de expressões matemáticas com template literals.
- Manipulação de strings e arrays com `slice()`, `split()`, `reverse()` e `join()`.
- Avaliação de expressões utilizando a função `evaluate()` do Math.js.
- Tratamento de exceções com `try/catch`.
- Separação de responsabilidades e composição de componentes.

### Interface e experiência do usuário

- Organização das teclas com CSS Grid e alinhamento com Flexbox.
- Estilo Neumorphism com sombras internas e externas.
- Dimensionamento fluido com `clamp()` e `min()`.
- Estados de foco, hover e active.
- Uso de elementos HTML semânticos.

## Desafios e decisões técnicas

### Comunicação bidirecional entre componentes

O estado do visor foi centralizado no `CalculatorPage`. O teclado utiliza `model.required<string>()` para atualizar esse estado por meio de two-way binding, enquanto o `CalculatorDisplay` recebe o valor por `input()`.

**Aprendizado:** compreender a diferença entre comunicação unidirecional e bidirecional e manter componentes sincronizados sem duplicar o estado.

### Avaliação e edição de expressões matemáticas

As teclas constroem uma expressão como string, que é avaliada pelo Math.js. A lógica do teclado controla o zero inicial, a remoção de caracteres e a recuperação após `ERROR!`. Exceções durante o cálculo são tratadas com `try/catch`.

**Aprendizado:** integrar uma biblioteca externa e gerenciar as transições de estado de uma interface interativa, considerando entradas inválidas e casos de borda.

### Reutilização de componentes

O `ButtonDigit` utiliza o seletor `button[appDigit]`, inputs booleanos e host bindings para aplicar variantes de estilo. A projeção de conteúdo permite reutilizar o mesmo componente para números, operadores e teclas utilitárias, preservando o elemento HTML nativo.

**Aprendizado:** construir componentes reutilizáveis com contratos de entrada específicos e separar a apresentação da lógica de interação.

## Casos de teste previstos

| Entrada | Resultado esperado |
| --- | --- |
| `2+3` | 5 |
| `9-4` | 5 |
| `6*7` | 42 |
| `8/2` | 4 |
| `2+3*4` | 14 |
| `1.5+2.5` | 4 |
| `123` seguido de `C` | 12 |
| Pressionar `AC` | 0 |
| Avaliar `5+` | `ERROR!` |
| Digitar `7` após `ERROR!` | 7 |

Os cenários acima descrevem resultados esperados; não representam testes automatizados executados.

## Executando localmente

Com o repositório completo e uma versão do Node.js compatível com suas dependências:

```bash
npm install
npx ng serve
```

Acesse `http://localhost:4200`.


## Referências

- [Angular](https://angular.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Math.js](https://mathjs.org/)
- [MDN — CSS](https://developer.mozilla.org/pt-BR/docs/Web/CSS)


Projeto desenvolvido como parte da minha jornada de aprendizagem prática em desenvolvimento de software.
