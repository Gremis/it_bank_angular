# Impacta Bank Angular

Este projeto recria o app `it-bank` usando Angular. O objetivo e manter o mesmo produto, fluxo e comportamento do projeto original em Next.js/React, mas configurado do zero com Angular para facilitar a comparacao entre as duas abordagens.

## Objetivo da comparacao

O repositorio `it-bank` mostra o Impacta Bank com Next.js, React, TypeScript e Tailwind CSS.

Este repositorio, `it-bank-angular`, implementa o mesmo prototipo com Angular, TypeScript, templates Angular, binding com `ngModel` e CSS global/componente. Assim fica mais simples observar diferencas como:

- estado em React com `useState` e `useMemo` versus propriedades e getters em uma classe Angular;
- JSX/componentes React versus templates HTML Angular;
- eventos React como `onClick` e `onSubmit` versus eventos Angular como `(click)` e `(ngSubmit)`;
- renderizacao condicional em React versus `*ngIf`;
- listas em React com `map` versus `*ngFor`;
- classes Tailwind no projeto original versus CSS escrito para a versao Angular.

## Sobre o projeto

O Impacta Bank e um prototipo front-end simples de internet banking. Ele nao possui back-end, banco de dados, autenticacao real ou integracao bancaria. Todos os dados ficam em memoria enquanto a pagina esta aberta.

O app permite:

- criar uma conta de usuario com nome, e-mail e senha;
- fazer login em uma sessao simulada;
- selecionar uma conta corrente ou poupanca para iniciar;
- visualizar saldo e extrato;
- filtrar transacoes por periodo;
- depositar dinheiro;
- sacar dinheiro;
- transferir para uma conta favorecida;
- sair da sessao e voltar para o login.

## Tecnologias

- Angular
- TypeScript
- CSS

## Como rodar

Instale as dependencias:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse:

```text
http://localhost:4200
```

Se o terminal mostrar um erro parecido com `Error: connect EPERM 127.0.0.1` junto com uma mensagem do Console Ninja, rode:

```bash
npm ci
npm run dev
```

A pasta `.vscode/settings.json` deste projeto desativa a instrumentacao automatica do Console Ninja para evitar esse conflito com o Angular CLI.

## Scripts

```bash
npm run dev
npm run build
npm run watch
```

## Estrutura principal

```text
src/
  app/
    app.component.ts
    app.component.html
    app.component.css
  index.html
  main.ts
  styles.css
```

## Observacoes

Este projeto e apenas um exercicio academico. Valores, contas, favorecidos e transacoes sao dados ficticios usados para representar o fluxo visual de um banco digital.
