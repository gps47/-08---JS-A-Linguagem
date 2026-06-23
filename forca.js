// ============================================================
// JOGO DA FORCA - feito em JavaScript puro, rodando no Node.js
// ============================================================

// 'readline-sync' é uma biblioteca que permite ler o que o
// jogador digita no terminal de forma simples (de forma síncrona,
// ou seja, o programa "espera" o jogador responder).
const readline = require("readline-sync");

// 'fs' é um módulo nativo do Node.js que usamos para ler e
// escrever arquivos (vamos usar para salvar o ranking em JSON).
const fs = require("fs");

// Nome do arquivo onde o ranking dos jogadores será salvo.
const ARQUIVO_RANKING = "ranking.json";

// Quantidade máxima de erros permitidos antes do jogador perder.
const MAX_ERROS = 6;

// ------------------------------------------------------------
// BANCO DE PALAVRAS
// ------------------------------------------------------------
// Cada categoria é uma lista de objetos, e cada objeto tem:
// - palavra: a palavra a ser adivinhada (sempre em maiúsculas)
// - dica: uma dica que pode ser usada pelo jogador (bônus)
const bancoDePalavras = {
  Tecnologia: [
    { palavra: "JAVASCRIPT", dica: "Linguagem de programação muito usada na web" },
    { palavra: "PYTHON", dica: "Linguagem de programação famosa pela sintaxe simples" },
    { palavra: "COMPUTADOR", dica: "Máquina usada para processar informações" },
    { palavra: "TECLADO", dica: "Periférico usado para digitar" },
    { palavra: "INTERNET", dica: "Rede mundial de computadores" },
    { palavra: "ALGORITMO", dica: "Sequência de passos para resolver um problema" },
    { palavra: "VARIAVEL", dica: "Espaço usado para guardar um valor no código" },
  ],
  Animais: [
    { palavra: "ELEFANTE", dica: "Maior animal terrestre, tem tromba" },
    { palavra: "GIRAFA", dica: "Animal com pescoço muito longo" },
    { palavra: "LEOPARDO", dica: "Felino selvagem com pelagem manchada" },
    { palavra: "TARTARUGA", dica: "Réptil que carrega sua casca" },
    { palavra: "GOLFINHO", dica: "Mamífero marinho muito inteligente" },
    { palavra: "CACHORRO", dica: "Conhecido como o melhor amigo do homem" },
    { palavra: "BORBOLETA", dica: "Inseto colorido que nasce de uma lagarta" },
  ],
  Frutas: [
    { palavra: "ABACAXI", dica: "Fruta tropical com casca espinhosa" },
    { palavra: "MORANGO", dica: "Fruta vermelha pequena e doce" },
    { palavra: "MARACUJA", dica: "Fruta usada para fazer suco calmante" },
    { palavra: "MELANCIA", dica: "Fruta grande, verde por fora e vermelha por dentro" },
    { palavra: "JABUTICABA", dica: "Fruta preta e brasileira que nasce no tronco da árvore" },
    { palavra: "GOIABA", dica: "Fruta usada para fazer goiabada" },
    { palavra: "LARANJA", dica: "Fruta cítrica usada para fazer suco no café da manhã" },
  ],
};

// ------------------------------------------------------------
// FUNÇÃO: normalizar texto
// ------------------------------------------------------------
// Remove acentos e deixa tudo em maiúsculas. Assim "É" e "E"
// são tratados como a mesma letra, evitando confusão pro jogador.
function normalizar(texto) {
  return texto
    .toUpperCase()
    .normalize("NFD") // separa a letra do acento (ex: "É" vira "E" + acento)
    .replace(/[\u0300-\u036f]/g, ""); // remove os acentos separados
}

// ------------------------------------------------------------
// FUNÇÃO: sortear categoria e palavra
// ------------------------------------------------------------
function escolherCategoria() {
  const categorias = Object.keys(bancoDePalavras);

  console.log("\nEscolha uma categoria:");
  categorias.forEach((cat, indice) => {
    console.log(`${indice + 1} - ${cat}`);
  });
  console.log(`${categorias.length + 1} - Sortear aleatoriamente`);

  const escolha = readline.questionInt("Digite o numero da opcao: ");

  // Se o jogador escolher a última opção (ou digitar algo inválido),
  // sorteamos uma categoria aleatória.
  if (escolha >= 1 && escolha <= categorias.length) {
    return categorias[escolha - 1];
  }

  const indiceAleatorio = Math.floor(Math.random() * categorias.length);
  return categorias[indiceAleatorio];
}

function escolherPalavra(categoria) {
  const listaDePalavras = bancoDePalavras[categoria];
  const indiceAleatorio = Math.floor(Math.random() * listaDePalavras.length);
  return listaDePalavras[indiceAleatorio]; // retorna { palavra, dica }
}

// ------------------------------------------------------------
// FUNÇÃO: monta a palavra escondida (ex: "J _ V _")
// ------------------------------------------------------------
function montarPalavraVisivel(palavra, letrasCertas) {
  return palavra
    .split("")
    .map((letra) => (letrasCertas.includes(letra) ? letra : "_"))
    .join(" ");
}

// ------------------------------------------------------------
// FUNÇÃO: desenha a forca em ASCII de acordo com o nº de erros
// ------------------------------------------------------------
function desenharForca(erros) {
  const desenhos = [
    `
       --------
       |      |
       |
       |
       |
       |
    ---------`,
    `
       --------
       |      |
       |      O
       |
       |
       |
    ---------`,
    `
       --------
       |      |
       |      O
       |      |
       |
       |
    ---------`,
    `
       --------
       |      |
       |      O
       |     /|
       |
       |
    ---------`,
    `
       --------
       |      |
       |      O
       |     /|\\
       |
       |
    ---------`,
    `
       --------
       |      |
       |      O
       |     /|\\
       |     /
       |
    ---------`,
    `
       --------
       |      |
       |      O
       |     /|\\
       |     / \\
       |
    ---------`,
  ];

  // Garante que não tentamos acessar um desenho que não existe.
  const indice = Math.min(erros, desenhos.length - 1);
  console.log(desenhos[indice]);
}

// ------------------------------------------------------------
// FUNÇÃO: mostra o estado atual do jogo na tela
// ------------------------------------------------------------
function mostrarStatus(palavra, letrasTentadas, letrasCertas, erros) {
  console.log("\n--------------------------------------");
  desenharForca(erros);
  console.log("Palavra: " + montarPalavraVisivel(palavra, letrasCertas));
  console.log(
    "Letras tentadas: " + (letrasTentadas.length > 0 ? letrasTentadas.join(", ") : "nenhuma")
  );
  console.log(`Erros: ${erros} / ${MAX_ERROS}`);
  console.log("--------------------------------------");
}

// ------------------------------------------------------------
// FUNÇÃO: calcula a pontuação da rodada
// ------------------------------------------------------------
// Regra escolhida (você pode mudar e descrever no README!):
// - Cada erro cometido reduz a pontuação.
// - Usar a dica também reduz a pontuação (penalidade do bônus).
// - Pontuação base: 100 pontos.
function calcularPontuacao(erros, usouDica) {
  let pontuacao = 100;
  pontuacao -= erros * 10; // cada erro tira 10 pontos
  if (usouDica) {
    pontuacao -= 20; // usar a dica tira 20 pontos
  }
  return Math.max(pontuacao, 0); // pontuação nunca fica negativa
}

// ------------------------------------------------------------
// FUNÇÕES DE RANKING (bônus) - salva em arquivo JSON
// ------------------------------------------------------------
function carregarRanking() {
  // Se o arquivo de ranking ainda não existe, retorna uma lista vazia.
  if (!fs.existsSync(ARQUIVO_RANKING)) {
    return [];
  }

  try {
    const conteudo = fs.readFileSync(ARQUIVO_RANKING, "utf-8");
    return JSON.parse(conteudo);
  } catch (erro) {
    // Se o arquivo estiver corrompido, começamos um ranking novo.
    console.log("Não foi possível ler o ranking salvo. Criando um novo.");
    return [];
  }
}

function salvarRanking(ranking) {
  fs.writeFileSync(ARQUIVO_RANKING, JSON.stringify(ranking, null, 2));
}

function adicionarResultadoAoRanking(nome, pontuacao) {
  const ranking = carregarRanking();
  ranking.push({ nome, pontuacao });

  // Ordena do maior para o menor (maior pontuação primeiro).
  ranking.sort((a, b) => b.pontuacao - a.pontuacao);

  salvarRanking(ranking);
}

function exibirRanking() {
  const ranking = carregarRanking();

  console.log("\n=========== RANKING ===========");
  if (ranking.length === 0) {
    console.log("Ainda não há jogadores no ranking.");
  } else {
    // Mostra apenas os 10 melhores, para não poluir a tela.
    ranking.slice(0, 10).forEach((jogador, indice) => {
      console.log(`${indice + 1}º - ${jogador.nome}: ${jogador.pontuacao} pontos`);
    });
  }
  console.log("================================\n");
}

// ------------------------------------------------------------
// FUNÇÃO: joga uma rodada completa do jogo da forca
// ------------------------------------------------------------
function jogarRodada(nomeJogador) {
  const categoria = escolherCategoria();
  const { palavra: palavraOriginal, dica } = escolherPalavra(categoria);
  const palavra = normalizar(palavraOriginal);

  let letrasCertas = [];
  let letrasTentadas = [];
  let erros = 0;
  let usouDica = false;

  console.log(`\nCategoria escolhida: ${categoria}`);
  console.log("Vamos começar! Boa sorte, " + nomeJogador + "!");

  // O loop continua até o jogador vencer ou esgotar as tentativas.
  while (erros < MAX_ERROS) {
    mostrarStatus(palavra, letrasTentadas, letrasCertas, erros);

    // Verifica se o jogador já descobriu todas as letras.
    const venceu = palavra.split("").every((letra) => letrasCertas.includes(letra));
    if (venceu) {
      break;
    }

    let entrada = readline
      .question("Digite uma letra (ou 'DICA' para usar uma dica): ")
      .trim();
    entrada = normalizar(entrada);

    // Opção de pedir dica (bônus de dicas).
    if (entrada === "DICA") {
      if (usouDica) {
        console.log("\nVocê já usou a dica nesta rodada!");
      } else {
        console.log(`\nDica: ${dica}`);
        usouDica = true;
      }
      continue; // volta para o início do loop sem gastar tentativa
    }

    // Validação: precisa ser exatamente UMA letra.
    if (entrada.length !== 1 || !/[A-Z]/.test(entrada)) {
      console.log("\nEntrada inválida! Digite apenas uma letra.");
      continue;
    }

    // Validação: letra repetida.
    if (letrasTentadas.includes(entrada)) {
      console.log("\nVocê já tentou essa letra! Tente outra.");
      continue;
    }

    letrasTentadas.push(entrada);

    if (palavra.includes(entrada)) {
      letrasCertas.push(entrada);
      console.log("\nBoa! Essa letra está na palavra.");
    } else {
      erros++;
      console.log("\nQue pena! Essa letra não está na palavra.");
    }
  }

  // Verifica o resultado final da rodada.
  const venceu = palavra.split("").every((letra) => letrasCertas.includes(letra));

  mostrarStatus(palavra, letrasTentadas, letrasCertas, erros);

  console.log("\n========== FIM DA RODADA ==========");
  console.log("Jogador: " + nomeJogador);

  let pontuacao = 0;

  if (venceu) {
    console.log("Resultado: Você VENCEU! 🎉");
    pontuacao = calcularPontuacao(erros, usouDica);
  } else {
    console.log("Resultado: Você PERDEU! 💀");
    pontuacao = 0; // perdendo a rodada, a pontuação é zero
  }

  console.log("A palavra era: " + palavraOriginal);
  console.log("Pontuação obtida: " + pontuacao);
  console.log("====================================\n");

  // Salva o resultado no ranking (bônus).
  adicionarResultadoAoRanking(nomeJogador, pontuacao);
}

// ------------------------------------------------------------
// FUNÇÃO PRINCIPAL: controla o fluxo geral do jogo
// ------------------------------------------------------------
function iniciarJogo() {
  console.log("========================================");
  console.log("        BEM-VINDO AO JOGO DA FORCA");
  console.log("========================================");

  const nomeJogador = readline.question("\nDigite o seu nome: ").trim() || "Jogador";

  let jogarNovamente = true;

  while (jogarNovamente) {
    jogarRodada(nomeJogador);
    exibirRanking();

    const resposta = readline
      .question("Deseja jogar novamente? (S/N): ")
      .trim()
      .toUpperCase();

    jogarNovamente = resposta === "S";
  }

  console.log("\nObrigado por jogar, " + nomeJogador + "! Até a próxima!");
}

// Inicia o jogo.
iniciarJogo();
