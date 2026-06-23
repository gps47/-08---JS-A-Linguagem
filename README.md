# 🪢 Jogo da Forca

Jogo da Forca desenvolvido em JavaScript puro, executado no terminal através do Node.js.

**Autor(a):** [SEU NOME COMPLETO AQUI]

---

## 📜 Regras do jogo

- O jogo sorteia (ou deixa você escolher) uma categoria de palavras.
- Uma palavra dessa categoria é sorteada e fica escondida, mostrando apenas espaços em branco (`_`) no lugar de cada letra.
- A cada rodada, você digita **uma letra por vez**:
  - Se a letra existir na palavra, ela é revelada em todas as posições em que aparece.
  - Se a letra **não** existir na palavra, conta como **um erro**.
- Você tem no máximo **6 erros**. Ao atingir esse limite, você perde a rodada e a palavra correta é revelada.
- Você vence a rodada se descobrir **todas as letras** da palavra antes de esgotar as tentativas.
- O jogo não diferencia letras maiúsculas de minúsculas, nem letras acentuadas (ex: digitar `e` ou `É` é tratado como a mesma letra `E`).
- Digitar uma letra repetida ou um caractere inválido (números, símbolos, mais de uma letra) **não conta como erro** — o jogo apenas avisa e pede uma nova entrada.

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
git clone <link-do-repositorio>

# 2. Entre na pasta do projeto
cd jogo-da-forca

# 3. Instale as dependências
npm install

# 4. Inicie o jogo
npm start
```

---

## 🧠 Personalizações feitas nesta versão

Como o enunciado da atividade deixa pontos em aberto para cada aluno personalizar o seu jogo, aqui estão as escolhas feitas nesta versão:

- **Cálculo da pontuação:** a rodada começa valendo 100 pontos. Cada erro cometido desconta 10 pontos, e o uso da dica desconta 20 pontos. A pontuação nunca fica negativa (mínimo é 0). Se o jogador perder a rodada, a pontuação da rodada é 0.
- **Desenho da forca:** o jogo desenha a forca em ASCII no terminal, que vai ganhando partes (cabeça, tronco, braços, pernas) a cada erro cometido, além de mostrar o contador numérico de erros.
- **Número máximo de erros:** 6 erros.
- **Acentos e maiúsculas/minúsculas:** o jogo normaliza tudo — remove acentos e ignora se a letra foi digitada em maiúscula ou minúscula, tratando-as como iguais.
- **Entradas inválidas/repetidas:** se o jogador digitar mais de uma letra, um número, um símbolo, ou uma letra que já tentou antes, o jogo **não** conta como erro — apenas avisa e pede uma nova tentativa.
- **Níveis de dificuldade:** não implementado nesta versão (fica como sugestão de melhoria futura).
- **Escolha da categoria:** o jogador pode escolher manualmente a categoria ou pedir para o jogo sortear uma aleatoriamente.
- **Múltiplas rodadas:** ao final de cada rodada, o jogo pergunta se o jogador deseja jogar novamente, podendo jogar quantas rodadas quiser na mesma execução.

## 🧐 Bônus implementados

- ✅ **Sistema de Dicas:** cada palavra do banco possui uma dica associada. Durante a rodada, o jogador pode digitar `DICA` no lugar de uma letra para receber essa dica. Usar a dica não gasta uma tentativa, mas reduz a pontuação final da rodada em 20 pontos. A dica só pode ser usada uma vez por rodada.
- ✅ **Ranking dos melhores jogadores:** ao final de cada rodada, o nome do jogador e a pontuação obtida são salvos no arquivo `ranking.json` (criado automaticamente na primeira execução). O ranking é exibido após cada rodada, ordenado da maior para a menor pontuação, mostrando os 10 melhores resultados.
- ❌ **Modo 2 jogadores:** não implementado nesta versão.

## 📚 Créditos — fontes de referência utilizadas

- Documentação oficial do [Node.js](https://nodejs.org/en/docs)
- Documentação do pacote [readline-sync](https://www.npmjs.com/package/readline-sync), utilizado para ler as entradas do jogador no terminal
- Documentação do módulo nativo [fs (File System) do Node.js](https://nodejs.org/api/fs.html), utilizado para salvar e ler o arquivo de ranking
- [MDN Web Docs](https://developer.mozilla.org/pt-BR/) — consulta sobre métodos de String e Array em JavaScript (`normalize`, `split`, `every`, `sort`, etc.)
- Modelo de `.gitignore` para projetos Node.js, gerado a partir do [repositório oficial do GitHub](https://github.com/github/gitignore)

## 📄 Licença

Sem licença definida (todos os direitos reservados por padrão). *(Caso queira tornar o projeto open source, recomenda-se adicionar uma licença como a [MIT](https://choosealicense.com/licenses/mit/).)*
