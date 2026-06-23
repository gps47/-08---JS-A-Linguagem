# 🪢 Jogo da Forca

Jogo da Forca desenvolvido em JavaScript puro, executado no terminal através do Node.js.

Autor: Gabriel Pereira Soares

## 🎮 Como jogar

1. Ao iniciar, informe o seu nome.
2. Escolha uma das categorias disponíveis (Tecnologia, Animais ou Frutas) digitando o número correspondente, ou escolha a opção de **sortear aleatoriamente**.
3. A cada rodada, o jogo mostra na tela:
   - O desenho da forca em ASCII (que vai "se completando" a cada erro).
   - A palavra com as letras já descobertas e as ainda ocultas (ex.: `J _ V _ S C R _ P T`).
   - As letras que você já tentou.
   - A quantidade de erros cometidos em relação ao máximo permitido.
4. Digite uma letra e pressione Enter para tentar.
5. Se quiser, digite `DICA` no lugar de uma letra para receber uma dica sobre a palavra (veja a penalidade abaixo).
6. Ao final da rodada, o jogo informa seu nome, se você venceu ou perdeu, a palavra correta, sua pontuação e o ranking atualizado.
7. Você pode optar por jogar novamente quantas vezes quiser.

## ▶️ Como executar

Pré-requisito: ter o [Node.js](https://nodejs.org/en/) instalado na sua máquina.

```bash
# 1. Clone este repositório
git clone <link do repositorio>

# 2. Entre na pasta do projeto
cd <jogo da forca> - Exemplo de nome

# 3. Instale as dependências
npm install

# 4. Inicie o jogo
npm start
```
