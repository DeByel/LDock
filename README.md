# LDock — Landing Page 1.0

Landing page conceitual para uma marca de estratégia, criatividade e produção de conteúdo. O projeto apresenta a proposta da LDock, seus diferenciais e um fluxo inicial de contato por formulário.

> Projeto desenvolvido para fins de estudo e experimentação de interface, branding e desenvolvimento web front-end.

## Visão geral

A LDock foi criada para comunicar uma ideia simples: conteúdo com personalidade precisa de estratégia, clareza e produção criativa.

A página utiliza uma estética escura, com detalhes em verde vibrante, tipografia de alto contraste e blocos de conteúdo objetivos. A intenção é passar uma sensação de serviço criativo, moderno e profissional, conduzindo o visitante até a ação principal:

**“Vamos fazer acontecer?”**

## O que a versão 1.0 contém

- Hero section com proposta de valor e chamada para ação.
- Navegação simples com acesso à seção de relatos.
- Área de marcas e criadores representados por imagens.
- Quatro cards de diferenciais:
  - Conteúdo original.
  - Planejamento.
  - Linguagem clara.
  - Produção criativa.
- Seção de indicadores de desempenho.
- Área de relatos e cenários ilustrativos.
- Rodapé com navegação de retorno ao início.
- Página de formulário para coleta de nome e e-mail.
- Página de confirmação após a validação do formulário.
- Layout adaptado para desktop, tablet e celular.

## Prévia visual

As imagens abaixo registram a versão visual atual do projeto.

### Hero e chamada principal

![Hero da landing page](docs/screenshots/01-hero.png)

### Diferenciais e indicadores

![Cards de serviços e indicadores](docs/screenshots/02-services-and-stats.png)

### Relatos

![Seção de relatos](docs/screenshots/03-testimonials.png)

### Formulário de contato

![Tela de autenticação](docs/screenshots/04-authentication.png)

## Fluxo do usuário

```text
index.html
    │
    ├── CTA “Vamos fazer acontecer?”
    │       ↓
    │   pages/auth.html
    │       ↓
    │   Validação no navegador
    │       ↓
    └── pages/valid.html
```

## Estrutura do projeto

```text
LDock/
├── index.html                 # Landing page principal
├── pages/
│   ├── auth.html              # Formulário de contato
│   └── valid.html             # Tela de confirmação
├── assets/
│   ├── icons/                 # Ícones dos diferenciais
│   └── img/                   # Logos, marcas e imagem de fundo
├── src/
│   ├── css/
│   │   ├── main.css           # Estilos da landing page
│   │   ├── auth.css           # Estilos do formulário
│   │   └── valid.css          # Estilos da confirmação
│   └── js/
│       └── auth.js            # Validação do formulário
├── docs/
│   └── screenshots/            # Capturas da interface documentada
└── README.md
```

## Identidade visual

### Cores

- Fundo quase preto esverdeado para criar profundidade e foco no conteúdo.
- Verde vibrante para destacar ações, números e pontos importantes.
- Tons claros de cinza e verde para textos secundários.
- Bordas translúcidas para separar áreas sem deixar a interface pesada.

### Tipografia

- **Space Grotesk:** títulos, números e elementos de maior impacto.
- **DM Sans:** textos corridos, descrições e elementos de interface.

### Direção de interface

- Alto contraste entre títulos e fundo.
- CTAs arredondados e visualmente destacados.
- Cards com bordas suaves, sombras e estados de hover.
- Espaçamento amplo para transmitir organização e qualidade.
- Responsividade com adaptação específica para telas menores.

## Tecnologias utilizadas

- HTML5 semântico.
- CSS3.
- JavaScript puro para validação do formulário.
- Google Fonts.
- Imagens PNG, JPEG e WebP.

Não há framework, banco de dados ou dependência de build no projeto atual.

## Como executar

Por ser uma aplicação estática, basta abrir o arquivo `index.html` no navegador.

Para uma experiência mais próxima de um ambiente real, também é possível servir a pasta com qualquer servidor HTTP local, como a extensão Live Server ou um servidor estático simples.

## Observações importantes

- A versão 1.0 é uma demonstração front-end.
- O formulário realiza validação no navegador, mas ainda não envia dados para um servidor.
- A tela de autenticação não representa um sistema real de login ou cadastro.
- Os números da seção de indicadores são parte da apresentação visual.
- Os relatos exibidos estão identificados como exemplos fictícios e não devem ser tratados como depoimentos reais.
- O projeto não possui integração com CRM, e-mail, analytics ou banco de dados.

## Próximos passos possíveis

- Conectar o formulário a um serviço de envio ou backend.
- Substituir os exemplos fictícios por cases reais autorizados.
- Adicionar links reais para contato e redes sociais.
- Criar uma página de serviços detalhada.
- Adicionar otimizações de SEO e Open Graph.
- Incluir métricas reais com uma ferramenta de analytics.
- Melhorar a acessibilidade com auditoria de teclado, contraste e leitores de tela.
- Configurar deploy em uma plataforma de hospedagem estática.

## Status

**Versão:** 1.0  
**Status:** Protótipo funcional de landing page  
**Objetivo:** Estudo de design, branding e desenvolvimento front-end
