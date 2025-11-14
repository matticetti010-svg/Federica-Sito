

// Aggiorna data e ora ogni secondo
function updateDateTime() {
  const now = new Date();
  const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  };
  document.getElementById('datetime').textContent = now.toLocaleDateString('it-IT', options);
}

setInterval(updateDateTime, 1000);
updateDateTime();

// Funzione per aprire/chiudere il menu a tre linee
function toggleMenu() {
  document.getElementById('menu').classList.toggle('hidden');
}
const form = document.getElementById('prenotazioneForm');
form.addEventListener('submit', function(e){
  e.preventDefault();

  const url = https://script.google.com/macros/s/AKfycbwsaNo0VOgT8O7OLIeNkAPP7udzQ47IckjhbX9KEPvbzM37ETqULvfreVA2xk9_SoVhJg/exec; // inserisci qui l'URL della web app Google
  const data = new FormData(form);

  fetch(url, { method: 'POST', body: data })
    .then(response => response.text())
    .then(result => {
      alert('Prenotazione inviata con successo!');
      form.reset();
    })
    .catch(error => {
      alert('Errore nell\'invio della prenotazione.');
      console.error(error);
    });
});

