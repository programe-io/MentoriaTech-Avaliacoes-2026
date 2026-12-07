function surpresa() {
  const destinos = [
    "🏖️ Sua próxima aventura pode ser nas Maldivas!",
    "🗼 Que tal conhecer a maravilhosa Paris?",
    "🌴 O Rio de Janeiro espera por você!"
  ];

  const sorteio = Math.floor(
    Math.random() * destinos.length
  );

  document.getElementById("resultado").innerHTML =
    destinos[sorteio];
\}$0