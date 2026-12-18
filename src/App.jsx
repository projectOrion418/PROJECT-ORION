
import { useEffect, useState } from 'react';
import './App.css';

const sections = [
  { name: 'Vue générale', icon: '◈' },
  { name: 'ORION ACADEMY', icon: '▤' },
  { name: 'ORION GENESIS', icon: '◎' },
  { name: 'ORION AEROSPACE', icon: '⌁' },
  { name: 'ORION LAB', icon: '⌘' },
  { name: 'ORION JOURNAL', icon: '▧' },
];

const academyArticles = {
  univers: {
    category: 'ASTRONOMIE',
    title: "L'Univers et ses grandes structures",
    introduction:
  "L'Univers contient tout ce que nous connaissons : l'espace, le temps, la matière et l'énergie. À très grande échelle, il est organisé en structures gigantesques.",

objectives: [
  'Comprendre ce que désigne le terme Univers.',
  'Identifier les principales structures cosmiques.',
  'Différencier une galaxie, une étoile et une nébuleuse.',
  'Comprendre la notion d’Univers observable.',
],

sections: [
      {
        heading: "1. Qu'est-ce que l'Univers ?",
        text: "L'Univers désigne l'ensemble de l'espace-temps et de tout ce qu'il contient. Il comprend les galaxies, les étoiles, les planètes, le gaz, la poussière et les différentes formes d'énergie.",
      },
      {
        heading: "2. Les galaxies",
        text: "Une galaxie est un immense ensemble d'étoiles, de gaz, de poussière et de matière noire, maintenu par la gravitation. Notre galaxie s'appelle la Voie lactée.",
      },
      {
        heading: "3. Les étoiles",
        text: "Une étoile est une boule de plasma dont l'énergie provient principalement de réactions de fusion nucléaire dans son cœur. Le Soleil est l'étoile de notre système solaire.",
      },
      {
        heading: "4. Les systèmes planétaires",
        text: "Un système planétaire est constitué d'une étoile et des objets qui gravitent autour d'elle : planètes, lunes, astéroïdes et comètes. Notre système solaire en est un exemple.",
      },
      {
        heading: "5. Les nébuleuses",
        text: "Les nébuleuses sont de vastes nuages de gaz et de poussière dans l'espace. Certaines sont des régions où de nouvelles étoiles peuvent se former.",
      },
      {
        heading: "6. La toile cosmique",
        text: "À très grande échelle, les galaxies ne sont pas réparties au hasard. Elles forment des filaments et des amas séparés par de vastes régions moins denses. Cette organisation est appelée la toile cosmique.",
      },
      {
        heading: "7. L'Univers observable",
        text: "L'Univers observable est la région dont la lumière a eu le temps de nous parvenir depuis le début de l'expansion cosmique. Il ne faut pas le confondre avec la totalité de l'Univers, dont les dimensions sont inconnues.",
      },
    ],
    
    vocabulary: [
      ['Galaxie', 'Ensemble d’étoiles, de gaz, de poussière et de matière noire.'],
      ['Étoile', 'Objet céleste qui produit de l’énergie, notamment par fusion nucléaire.'],
      ['Nébuleuse', 'Nuage de gaz et de poussière dans l’espace.'],
      ['Année-lumière', 'Distance parcourue par la lumière en une année.'],
      ['Toile cosmique', 'Organisation à grande échelle de la matière dans l’Univers.'],
    ],
  },

  systeme_solaire: {
    category: 'ASTRONOMIE',
    title: 'Le système solaire : notre voisinage cosmique',
    introduction:
      "Le système solaire est notre environnement spatial. Il est constitué du Soleil et de tous les objets célestes liés à lui par la gravitation.",
objectives: [
  'Comprendre l’organisation du système solaire.',
  'Identifier les huit planètes.',
  'Différencier les planètes rocheuses et géantes.',
  'Découvrir les petits corps célestes.',
],
    sections: [
      {
        heading: '1. Qu’est-ce que le système solaire ?',
        text: 'Le système solaire est un ensemble composé du Soleil, de huit planètes, de leurs satellites naturels et de nombreux petits corps célestes.',
      },
      {
        heading: '2. Le Soleil',
        text: 'Le Soleil est une étoile située au centre du système solaire. Sa gravité maintient les planètes et de nombreux autres objets sur leurs orbites.',
      },
      {
        heading: '3. Les huit planètes',
        text: 'Les planètes sont Mercure, Vénus, la Terre, Mars, Jupiter, Saturne, Uranus et Neptune. Les quatre premières sont rocheuses, tandis que les quatre dernières sont des planètes géantes.',
      },
      {
        heading: '4. Les satellites naturels',
        text: 'Les satellites naturels sont des objets qui orbitent autour d’une planète ou d’un autre corps céleste. La Lune est le satellite naturel de la Terre.',
      },
      {
        heading: '5. Les petits corps célestes',
        text: 'Le système solaire contient aussi des astéroïdes, des comètes et des météoroïdes. Ils sont très différents par leur taille, leur composition et leur trajectoire.',
      },
      {
        heading: '6. La ceinture de Kuiper',
        text: 'Au-delà de Neptune se trouve la ceinture de Kuiper, une région qui contient de nombreux petits corps glacés. Pluton en fait partie.',
      },
      {
        heading: '7. Un système immense',
        text: 'Les distances dans le système solaire sont gigantesques. L’unité astronomique, qui correspond à la distance moyenne entre la Terre et le Soleil, permet de les mesurer plus facilement.',
      },
    ],

    vocabulary: [
      ['Orbite', 'Trajectoire d’un objet autour d’un autre sous l’effet de la gravité.'],
      ['Satellite naturel', 'Objet céleste qui orbite autour d’un autre corps.'],
      ['Astéroïde', 'Petit corps céleste principalement rocheux ou métallique.'],
      ['Comète', 'Corps céleste riche en glaces et en poussières.'],
      ['Unité astronomique', 'Unité de distance correspondant à environ 150 millions de kilomètres.'],
    ],
  },
};

const modules = {
  'ORION ACADEMY': {
    subtitle: 'CENTRE DE CONNAISSANCES SCIENTIFIQUES',
    title: 'Explorer les connaissances de l’Univers.',
    description:
      'Une encyclopédie scientifique pour comprendre les phénomènes qui façonnent notre Univers.',
    cards: [
      ['ASTRONOMIE', 'Étoiles, galaxies et nébuleuses.'],
      ['SYSTÈME SOLAIRE', 'Soleil, planètes et lunes.'],
      ['PHYSIQUE', 'Gravité, lumière et espace-temps.'],
      ['COSMOLOGIE', 'Big Bang, expansion et Univers.'],
      ['OBJETS COSMIQUES', 'Trous noirs, pulsars et quasars.'],
      ['CARNET SCIENTIFIQUE', 'Notes et connaissances personnelles.'],
    ],
  },

  'ORION GENESIS': {
    subtitle: 'LABORATOIRE DE SIMULATION',
    title: 'Simuler les phénomènes de l’Univers.',
    description:
      'Créer des expériences interactives pour observer et comprendre les lois de la physique.',
    cards: [
      ['GRAVITÉ', 'Comprendre les effets de la gravitation.'],
      ['ORBITE', 'Observer le mouvement des corps célestes.'],
      ['SYSTÈME SOLAIRE', 'Explorer les relations entre les planètes.'],
      ['UNIVERS', 'Découvrir l’expansion cosmique.'],
      ['TROUS NOIRS', 'Étudier leurs propriétés théoriques.'],
      ['EXPÉRIENCES', 'Créer nos propres simulations.'],
    ],
  },

  'ORION AEROSPACE': {
    subtitle: 'INGÉNIERIE SPATIALE CONCEPTUELLE',
    title: 'Imaginer les véhicules spatiaux de demain.',
    description:
      'Étudier les technologies spatiales et concevoir des véhicules et missions fictifs fondés sur la science.',
    cards: [
      ['LANCEURS', 'Comprendre les systèmes de lancement.'],
      ['VAISSEAUX', 'Concevoir des véhicules spatiaux.'],
      ['SONDES', 'Imaginer des missions robotiques.'],
      ['STATIONS', 'Étudier les habitats orbitaux.'],
      ['PROPULSION', 'Découvrir les principes de propulsion.'],
      ['MISSIONS ORION', 'Créer notre programme spatial fictif.'],
    ],
  },

  'ORION LAB': {
    subtitle: 'RECHERCHE ET EXPÉRIMENTATION',
    title: 'La science par l’expérimentation.',
    description:
      'Un espace pour réaliser des calculs, explorer des équations et développer des outils scientifiques.',
    cards: [
      ['CALCULATRICE', 'Effectuer des calculs scientifiques.'],
      ['GRAVITÉ', 'Étudier les relations gravitationnelles.'],
      ['DISTANCES', 'Convertir les unités astronomiques.'],
      ['PHYSIQUE', 'Explorer les équations fondamentales.'],
      ['EXPÉRIENCES', 'Organiser des expériences virtuelles.'],
      ['RECHERCHE', 'Conserver les résultats de nos études.'],
    ],
  },

  'ORION JOURNAL': {
    subtitle: 'ARCHIVES SCIENTIFIQUES',
    title: 'Chaque découverte mérite une trace.',
    description:
      'Le journal centralise nos recherches, nos notes, nos découvertes et les avancées de PROJECT ORION.',
    cards: [
      ['NOTES', 'Enregistrer nos idées et observations.'],
      ['DÉCOUVERTES', 'Archiver les connaissances acquises.'],
      ['RECHERCHES', 'Suivre les sujets étudiés.'],
      ['MISSIONS', 'Conserver les étapes du projet.'],
      ['ARCHIVES', 'Retrouver les anciens travaux.'],
      ['PROGRESSION', 'Suivre le développement de l’agence.'],
    ],
  },
};

const divisions = [
  ['ORION COMMAND', 'Centre de commandement et gestion du projet.', 60],
  ['ORION ACADEMY', 'Encyclopédie et carnet scientifique.', 0],
  ['ORION GENESIS', 'Simulations de phénomènes astronomiques.', 0],
  ['ORION AEROSPACE', 'Conception conceptuelle de vaisseaux et missions.', 0],
  ['ORION LAB', 'Calculs, expériences et outils scientifiques.', 0],
  ['ORION JOURNAL', 'Archives et suivi des découvertes.', 0],
];

function App() {
  const [active, setActive] = useState('Vue générale');
  const [showHome, setShowHome] = useState(true);
  const [clock, setClock] = useState(new Date());
  const [selectedArticle, setSelectedArticle] = useState(null);
  useEffect(() => {
    const timer = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const date = clock.toLocaleDateString('fr-CA', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const time = clock.toLocaleTimeString('fr-CA');

  const openSection = (name) => {
    setActive(name);
    setSelectedArticle(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const module = modules[active];

return (
  showHome ? (
    <div className="orion-home">
      <div className="home-content">
        <button onClick={() => setShowHome(false)}>
          ENTRER DANS L'AGENCE <span>→</span>
        </button>
      </div>
    </div>
  ) : (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-top">
          <span className="sidebar-logo">◈</span>
          <div>
            <strong>PROJECT ORION</strong>
            <small>AGENCE SPATIALE</small>
          </div>
        </div>

        <div className="nav-label">CENTRE DE COMMANDEMENT</div>
        <nav>
          {sections.map((section) => (
            <button
              key={section.name}
              className={
                active === section.name
                  ? 'nav-item active'
                  : 'nav-item'
              }
              onClick={() => openSection(section.name)}
            >
              <span>{section.icon}</span>
              {section.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <span className="status-dot"></span>
          SYSTÈME OPÉRATIONNEL
          <small>PROJECT ORION · 2026</small>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <span>ORION / COMMAND / {active.toUpperCase()}</span>
          <span className="online">● SYSTÈME ACTIF</span>
        </header>

        {active === 'Vue générale' ? (
          <>
            <section className="welcome">
              <span className="eyebrow">
                QUARTIER GÉNÉRAL · ORION COMMAND
              </span>
              <h1>Bienvenue au centre de commande.</h1>
              <p>Comprendre. Simuler. Explorer.</p>
            </section>

            <section className="section-heading">
              <div>
                <span lassName="eyebrow">TABLEAU DE BORD</span>
                <h2>État de PROJECT ORION</h2>
              </div>
              <div className="clock">
                <strong>{time}</strong>
                <span>{date}</span>
              </div>
            </section>

            <section className="cards">
              <article className="info-card">
                <span className="card-icon">✦</span>
                <span className="card-label">AGENCE</span>
                <h3>PROJECT ORION</h3>
                <p>Agence scientifique spatiale fictive.</p>
              </article>

              <article className="info-card">
                <span className="card-icon">◎</span>
                <span className="card-label">MISSION</span>
                <h3>Explorer l'Univers</h3>
                <p>Étudier les phénomènes cosmiques.</p>
              </article>

              <article className="info-card">
                <span className="card-icon">⌁</span>
                <span className="card-label">PROCHAINE ÉTAPE</span>
                <h3>ORION ACADEMY</h3>
                <p>Construire notre encyclopédie scientifique.</p>
              </article>
            </section>

            <section className="mission-panel">
              <div>
                <span className="eyebrow">DIRECTIVE PRINCIPALE</span>
                <h2>Un Univers à comprendre.</h2>
                <p>
                  Construire des connaissances, développer des outils
                  scientifiques et imaginer les missions spatiales de demain.
                </p>
              </div>
              <div className="orbit">ORION</div>
            </section>

            <section className="division-section">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">STRUCTURE DE L'AGENCE</span>
                  <h2>Nos divisions</h2>
                </div>
                <span className="date">6 DIVISIONS</span>
              </div>

              <div className="division-grid">
                {divisions.map(([name, description, progress]) => (
                  <article
                    className="division-card"
                    key={name}
                    onClick={() =>
                      openSection(
                        name === 'ORION COMMAND' ? 'Vue générale' : name
                      )
                    }
                  >
                    <span className="division-status">
                      {progress > 0 ? 'EN CONSTRUCTION' : 'À DÉVELOPPER'}
                    </span>
                    <h3>{name}</h3>
                    <p>{description}</p>
                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                    <small>{progress}% de progression</small>
                  </article>
                ))}
              </div>
            </section>

            <section className="mission-panel next-step">
              <div>
                <div className="article-meta">
  <span>ORION ACADEMY</span>
  <span>BASE SCIENTIFIQUE</span>
  <span>
    ARTICLE {selectedArticle === 'univers' ? '001' : '002'}
  </span>
</div>
                <h2>Construire ORION ACADEMY.</h2>
                <p>
                  Organiser notre savoir scientifique : Univers, étoiles,
                  planètes, gravité, trous noirs et bien plus.
                </p>
              </div>
              <div className="orbit">011</div>
            </section>
          </>
        ) : (
          <section className="module-page">
            <span className="eyebrow">{module.subtitle}</span>
            <h1>{module.title}</h1>
            <p className="module-description">{module.description}</p>

            <div className="module-notice">
              <span>◈</span>
              <div>
                <strong>DIVISION EN DÉVELOPPEMENT</strong>
                <p>
                  Cette section est créée. Ses outils et son contenu seront
                  développés progressivement.
                </p>
              </div>
            </div>

            <div className="section-heading">
              <div>
                <span className="eyebrow">ORGANISATION</span>
                <h2>Domaines de la division</h2>
              </div>
              <span className="date">
                {module.cards.length} DOMAINES
              </span>
            </div>

            
{selectedArticle && active === 'ORION ACADEMY' ? (
  <article className="academy-article">
    <button
      className="back-button"
      onClick={() => setSelectedArticle(null)}
    >
      ← Retour aux domaines
    </button>

    <span className="eyebrow">
      ORION ACADEMY / {academyArticles[selectedArticle].category}
    </span>

    <h2>{academyArticles[selectedArticle].title}</h2>

  <p className="article-intro">
  {academyArticles[selectedArticle].introduction}
</p>

<section className="article-objectives">
  <h3>OBJECTIFS D'APPRENTISSAGE</h3>

  <ul>
    {academyArticles[selectedArticle].objectives.map((objective, index) => (
      <li key={index}>{objective}</li>
    ))}
  </ul>
</section>
{selectedArticle === 'univers' && (
  <div className="article-image">
    <img
      src="/images/univers.png"
      alt="Illustration de l'Univers et de ses grandes structures"
    />
    <p>Figure 001 — L'Univers et ses grandes structures.</p>
  </div>
)}

{selectedArticle === 'systeme_solaire' && (
  <div className="article-image">
    <img
      src="/images/systeme-solaire.png"
      alt="Illustration scientifique du système solaire"
    />
    <p>Figure 002 — Organisation générale du système solaire.</p>
  </div>
)}
    <div className="article-banner">
      <span>STATUT SCIENTIFIQUE</span>
      <strong>CONNAISSANCES SCIENTIFIQUES ÉTABLIES</strong>
      <p>Article pédagogique fondé sur les connaissances actuelles.</p>
    </div>

    {academyArticles[selectedArticle].sections.map((section) => (
      <section className="article-section" key={section.heading}>
        <h3>{section.heading}</h3>
        <p>{section.text}</p>
      </section>
    ))}

    <section className="article-vocabulary">
      <h3>Vocabulaire scientifique</h3>
      {academyArticles[selectedArticle].vocabulary.map(([term, definition]) => (
        <div className="vocabulary-row" key={term}>
          <strong>{term}</strong>
          <p>{definition}</p>
        </div>
      ))}
    </section>
    <div className="article-navigation">
  <button
    onClick={() =>
      setSelectedArticle(
        selectedArticle === 'univers'
          ? 'systeme_solaire'
          : 'univers'
      )
    }
  >
    {selectedArticle === 'univers'
      ? 'ARTICLE SUIVANT →'
      : '← ARTICLE PRÉCÉDENT'}
  </button>
</div>
  </article>
) : (
  <div className="division-grid">
    {module.cards.map(([title, description], index) => (
      <article
        className="division-card"
        key={title}
        onClick={() => {
         if (active === 'ORION ACADEMY') {
  if (title === 'ASTRONOMIE') {
    setSelectedArticle('univers');
  }

  if (title === 'SYSTÈME SOLAIRE') {
    setSelectedArticle('systeme_solaire');
  }
          }
        }}
      >
        <span className="division-status">
          MODULE {String(index + 1).padStart(2, '0')}
        </span>
        <h3>{title}</h3>
        <p>{description}</p>
        <small>
          {active === 'ORION ACADEMY' && title === 'ASTRONOMIE'
            ? 'OUVRIR LE COURS →'
            : 'À CONSTRUIRE'}
        </small>
      </article>
    ))}
  </div>
)}

            <section className="mission-panel next-step">
              <div>
                <span className="eyebrow">PROJECT ORION</span>
                <h2>La recherche continue.</h2>
                <p>
                  Chaque domaine deviendra progressivement un outil
                  interactif et une source de connaissances.
                </p>
              </div>
              <div className="orbit">ORION</div>
            </section>
          </section>
        )}

        <footer>
          PROJECT ORION <span>·</span> COMPRENDRE. SIMULER. EXPLORER.
        </footer>
      </main>
    </div>
    )
  );
}

export default App;