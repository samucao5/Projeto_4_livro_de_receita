# Livro de Receitas

Aplicação feita com React que apresenta receitas recebidas da API DummyJSON. É possível pesquisar pelo nome da receita e marcar ou desmarcar receitas favoritas; a tela também informa quando está carregando ou quando ocorre um erro na conexão.

## Como rodar

1. Instale as dependências: `npm install`
2. Inicie o servidor: `npm run dev`
3. Abra no navegador o endereço exibido no terminal (normalmente `http://localhost:5173`).

Para encerrar o servidor, pressione `Ctrl + C` no terminal.

## Funcionalidades

- Exibe as 30 receitas retornadas pela API DummyJSON.
- Mostra foto, nome, cozinha, tempo total, porções, nota e dificuldade.
- Pesquisa receitas pelo nome, sem diferenciar letras maiúsculas e minúsculas.
- Permite marcar e desmarcar receitas favoritas.
- Exibe a quantidade de receitas favoritas no cabeçalho.
- Mostra mensagens de carregamento, lista vazia e erro de conexão.

## Tela

Depois de iniciar o projeto, tire uma captura de tela da aplicação funcionando e salve o arquivo como `docs/tela.png`. A imagem aparecerá aqui no GitHub:

![Tela do Livro de Receitas](docs/tela.png)

## Feito por

Seu nome — [GitHub](https://github.com/SEU-USUARIO)

---

## Sobre o projeto

Este projeto utiliza React e Vite. Os componentes prontos do kit foram mantidos, e foram criados `CartaoReceita` e `BotaoFavorito` em `src/components/`. A tela e os estados da aplicação ficam em `src/App.jsx`.

As receitas e imagens são fornecidas pela [DummyJSON](https://dummyjson.com/docs/recipes).
