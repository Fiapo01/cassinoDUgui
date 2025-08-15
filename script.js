// Esses são os símbolos do caça-níquel (os emojis)
const symbols = ["🍒", "🍋", "🍉"];

// Pega os três espaços onde vai mostrar os símbolos
const reels = [
  document.getElementById("reel1"),
  document.getElementById("reel2"),
  document.getElementById("reel3")
];

// Pega o botão de jogar, a área da mensagem, o saldo e o seletor de aposta
const spinBtn = document.getElementById("spinBtn");
const resultDiv = document.getElementById("result");
const balanceSpan = document.getElementById("balance");
const betSelect = document.getElementById("betAmount");

// Começa com 100 créditos
let balance = 500;

// Fator de multiplicação para vitória
const bonusMultiplier = 10; // Ex: aposta 20 => ganha 20*5 = 100 créditos

spinBtn.addEventListener("click", () => {
  // Valor da aposta
  const bet = parseInt(betSelect.value);

  // Se não tiver créditos suficientes
  if (balance < bet) {
    resultDiv.textContent = "F5 pra recarregar o saldo";
    resultDiv.style.color = "#f55";
    return;
  }

  // Desconta aposta
  balance -= bet;
  balanceSpan.textContent = balance;

  // Desliga botão
  spinBtn.disabled = true;

  // Limpa mensagem
  resultDiv.textContent = "";

  let spins = [0, 0, 0];
  const maxSpins = 20;
  const spinInterval = 80;
  let count = 0;

  let interval = setInterval(() => {
    for (let i = 0; i < reels.length; i++) {
      reels[i].textContent = symbols[Math.floor(Math.random() * symbols.length)];
    }
    count++;

    if (count >= maxSpins) {
      clearInterval(interval);

      for (let i = 0; i < reels.length; i++) {
        let finalSymbol = symbols[Math.floor(Math.random() * symbols.length)];
        reels[i].textContent = finalSymbol;
        spins[i] = finalSymbol;
      }

      if (spins[0] === spins[1] && spins[1] === spins[2]) {
        const winAmount = bet * bonusMultiplier;
        balance += winAmount;
        resultDiv.textContent = `Parabéns! Você ganhou ${winAmount} créditos!`;
        resultDiv.style.color = "#4CAF50";
      } else {
        resultDiv.textContent = "Que azar, tente novamente!";
        resultDiv.style.color = "#ffb800";
      }

      balanceSpan.textContent = balance;
      spinBtn.disabled = false;
    }
  }, spinInterval);
});
