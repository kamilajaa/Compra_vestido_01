# Teste de Compra - Automation Exercise

Projeto de estudo de automação de testes com Playwright, testando o fluxo completo de compra de um vestido no site [Automation Exercise](https://automationexercise.com/).

## O que esse teste faz

1. Faz login com usuário existente
2. Limpa o carrinho (se tiver algo)
3. Navega até a página de produtos
4. Escolhe o vestido "Sleeveless Dress" (ID 3)
5. Adiciona ao carrinho
6. Vai para o checkout
7. Preenche os dados do cartão
8. Confirma que o pedido foi realizado com sucesso

## Como rodar

### Instalar dependências
```bash
npm install
```

### Rodar o teste
```bash
npx playwright test --headed
```

## Tecnologias

- [Playwright](https://playwright.dev/) - Framework de automação de testes
- JavaScript - Linguagem dos testes

## Problemas que tive e como resolvi

### Popups de anúncio travavam o teste
O site abre popups do Google Ads de forma aleatória. Resolvi bloqueando as requisições de anúncio no início do teste:

```javascript
await page.route("**/*", route => {
    const url = route.request().url();
    const blocked = ['googleads', 'doubleclick', 'googlesyndication', 'vignette'];
    if (blocked.some(host => url.includes(host))) route.abort();
    else route.continue();
});
```

### Carrinho acumulava produtos
A cada execução do teste, o produto era adicionado novamente ao carrinho (que fica salvo na sessão). Resolvi limpando o carrinho antes de começar o fluxo de compra.

### Seletores ambíguos
Às vezes o Playwright encontrava mais de um elemento com o mesmo seletor (ex: link "View Cart" no header e no modal). Aprendi a usar seletores mais específicos ou o `.first()` para pegar o primeiro elemento.

## Aprendizados

- Sempre limpar estado (cookies, carrinho) antes do teste
- Usar `data-qa` ou `data-testid` quando disponível é mais confiável que classe CSS
- Bloquear requisições de terceiros (ads, analytics) deixa o teste mais estável
- `getByRole` e `getByText` são mais legíveis e resilientes que seletores CSS complexos
