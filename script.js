// Questo file contiene il comportamento della pagina.
const ciaoButton = document.querySelector('#ciao-button');
const ciaoMessaggio = document.querySelector('#ciao-messaggio');

// Mostra il messaggio quando si clicca il pulsante.
ciaoButton.addEventListener('click', function () {
  ciaoMessaggio.textContent = 'Ciao!';
});
