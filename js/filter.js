// Filtriranje izdelkov po kategorijah na strani Ponudba
const gumbi = document.querySelectorAll('.filter');
const izdelki = document.querySelectorAll('.izdelek');

gumbi.forEach((gumb) => {
  gumb.setAttribute('aria-pressed', gumb.classList.contains('aktiven'));

  gumb.addEventListener('click', () => {
    const kategorija = gumb.dataset.kategorija;

    gumbi.forEach((g) => {
      g.classList.toggle('aktiven', g === gumb);
      g.setAttribute('aria-pressed', g === gumb);
    });

    izdelki.forEach((izdelek) => {
      const prikazi = kategorija === 'vse' || izdelek.dataset.kategorija === kategorija;
      izdelek.style.display = prikazi ? '' : 'none';
    });
  });
});
