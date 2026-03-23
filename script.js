const villeInput = document.querySelector("#ville");
const btn = document.querySelector("#Search");
const result = document.querySelector("#result");

btn.addEventListener("click", () => {
  const nameVille = villeInput.value.trim();
  if (!nameVille) {
    result.innerHTML = '<div class="error">Veuillez entrer une ville !</div>';
    return;
  }

  const apiKey = "8066c157bcdac7a838b9120436085be3"; 
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${nameVille}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => {
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error("Clé API invalide !");
        } else if (response.status === 404) {
          throw new Error("Ville introuvable !");
        } else {
          throw new Error(`Erreur: ${response.status}`);
        }
      }
      return response.json();
    })
    .then(data => {
      const iconCode = data.weather[0].icon;
      const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

      result.innerHTML = `
        <img src="${iconUrl}" alt="1">
        <div class="temperature">${Math.round(data.main.temp)}°C</div>
        <div class="description">${data.weather[0].description}</div>
        <div>Ressenti: ${Math.round(data.main.feels_like)}°C</div>
        <div>Humidité: ${data.main.humidity}%</div>
        <div>Vent: ${data.wind.speed} m/s</div>
      `;
    })
    .catch(error => {
      result.innerHTML = `<div class="error">${error.message}</div>`;
    });
});
