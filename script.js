// Les trois signes possibles
const signes = ['pierre', 'papier', 'ciseaux'];

const noms = {
  pierre: 'Pierre',
  papier: 'Papier',
  ciseaux: 'Ciseaux',
};

// Score de la partie
const score = {
  toi: 0,
  ordi: 0,
  egalites: 0,
};

const signeToi = document.getElementById('signe-toi');
const signeOrdi = document.getElementById('signe-ordi');
const nomToi = document.getElementById('nom-toi');
const nomOrdi = document.getElementById('nom-ordi');
const resultat = document.getElementById('resultat');
const scoreToi = document.getElementById('score-toi');
const scoreOrdi = document.getElementById('score-ordi');
const scoreEgalites = document.getElementById('score-egalites');
const boutons = document.querySelectorAll('.choice');
const boutonRejouer = document.getElementById('rejouer');

// L'ordinateur tire un signe au hasard
function choisirSigneOrdi() {
  const hasard = Math.floor(Math.random() * signes.length);
  return signes[hasard];
}

// Renvoie 'toi', 'ordi' ou 'egalite'
function quiGagne(signeJoueur, signeOrdinateur) {
  if (signeJoueur === signeOrdinateur) {
    return 'egalite';
  }

  const pierreBatCiseaux = signeJoueur === 'pierre' && signeOrdinateur === 'ciseaux';
  const papierBatPierre = signeJoueur === 'papier' && signeOrdinateur === 'pierre';
  const ciseauxBatPapier = signeJoueur === 'ciseaux' && signeOrdinateur === 'papier';

  if (pierreBatCiseaux || papierBatPierre || ciseauxBatPapier) {
    return 'toi';
  }

  return 'ordi';
}

// Affiche l'icône du signe choisi dans un panneau
function afficherSigne(panneau, nomSigne) {
  const bouton = document.querySelector('.choice[data-choix="' + nomSigne + '"]');
  const icone = bouton.querySelector('svg');
  panneau.innerHTML = icone.outerHTML;
}

function mettreAJourScore() {
  scoreToi.textContent = score.toi;
  scoreOrdi.textContent = score.ordi;
  scoreEgalites.textContent = score.egalites;
}

// Une manche : le joueur a cliqué sur un signe
function jouer(signeJoueur) {
  const signeOrdinateur = choisirSigneOrdi();
  const gagnant = quiGagne(signeJoueur, signeOrdinateur);

  afficherSigne(signeToi, signeJoueur);
  afficherSigne(signeOrdi, signeOrdinateur);
  nomToi.textContent = noms[signeJoueur];
  nomOrdi.textContent = noms[signeOrdinateur];

  resultat.classList.remove('is-win', 'is-loss', 'is-draw');

  if (gagnant === 'toi') {
    score.toi = score.toi + 1;
    resultat.textContent = 'Gagné !';
    resultat.classList.add('is-win');
  } else if (gagnant === 'ordi') {
    score.ordi = score.ordi + 1;
    resultat.textContent = 'Perdu';
    resultat.classList.add('is-loss');
  } else {
    score.egalites = score.egalites + 1;
    resultat.textContent = 'Égalité';
    resultat.classList.add('is-draw');
  }

  mettreAJourScore();
}

function rejouer() {
  score.toi = 0;
  score.ordi = 0;
  score.egalites = 0;

  signeToi.textContent = '?';
  signeOrdi.textContent = '?';
  nomToi.textContent = '—';
  nomOrdi.textContent = '—';
  resultat.textContent = 'Choisis un signe.';
  resultat.classList.remove('is-win', 'is-loss', 'is-draw');

  mettreAJourScore();
}

boutons.forEach(function (bouton) {
  bouton.addEventListener('click', function () {
    jouer(bouton.dataset.choix);
  });
});

boutonRejouer.addEventListener('click', rejouer);
