document.getElementById("searchBtn").addEventListener("click", async () => {
  const pokeName = document
    .getElementById("pokemonName")
    .value.toLowerCase()
    .trim();
  const card = document.getElementById("characterCard");
  console.log(card);
  console.log(pokeName);

  if (!pokeName) return alert("Ingrese un nombre de Pókemon");

  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokeName}`);

    if (!res.ok) throw new Error("Pókemon no encontrado");

    const data = await res.json();
    const abilities = data.abilities.map((a) => a.ability.name.toUpperCase());
    const imageUrl = data.sprites.other.dream_world.front_default;
    const nameMayus = data.name.toUpperCase();

    const cryPlayer = new Audio();
    cryPlayer.preload = "auto";

    const cryUrl = data.cries?.latest || data.cries?.legacy;

    if (cryUrl) {
      cryPlayer.pause();
      cryPlayer.currentTime = 0;
      cryPlayer.src = cryUrl;
      await cryPlayer.play();
    }

    console.log(abilities);
    console.log(data);

    card.innerHTML = `
<h1>${nameMayus}</h1>
<img src=" ${imageUrl}" alt="${data.name}">
<p><strong>TIPO:</strong> ${data.types[0].type.name.toUpperCase()}</p>
<p><strong>HABILIDADES</strong></p>
  <ul style="list-style-type: none; text-align: left;">
    ${abilities.map((name) => `<li>${name}</li>`).join("")}
  </ul>
`;

    card.style.display = "block";
  } catch (error) {
    alert(error.message);
    card.innerHTML = `<p>No se encontró el personaje.</p>`;
    card.style.display = "block";
  }
});
