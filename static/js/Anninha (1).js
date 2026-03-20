document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("pokemon-container");

  fetch("https://pokeapi.co/api/v2/pokemon?limit=9")
    .then(res => res.json())
    .then(data => {
      data.results.forEach(poke => {
        fetch(poke.url)
          .then(res => res.json())
          .then(pokemon => {
            const card = document.createElement("div");
            card.classList.add("card");

            card.innerHTML = `
              <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
              <h3>${pokemon.name}</h3>
              <p>Altura: ${(pokemon.height / 10).toFixed(1)} m</p>
              <p>Peso: ${(pokemon.weight / 10).toFixed(1)} kg</p>
            `;

            container.appendChild(card);
          });
      });
    });
});
