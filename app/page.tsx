const offres = [
  {
    slug: "dirigeant",
    titre: "Contrat de Travail de l'Ange Gardien du Dirigeant",
    description:
      "Contrat personnalisé pour le chef d'entreprise, incluant les missions de protection, de communication céleste et d'assistance stratégique. Parce que même les grands décideurs méritent un soutien de l'au-delà.",
  },
  {
    slug: "entreprise",
    titre: "Contrat de Travail de l'Ange Gardien de l'Entreprise",
    description:
      "Contrat destiné à symboliser la protection et l'harmonie de l'entreprise dans son ensemble. Une présence bienveillante pour veiller sur vos équipes, vos projets et votre bonne étoile.",
  },
  {
    slug: "famille",
    titre: "Contrat de Travail de l'Ange Gardien de la Famille",
    description:
      "Contrat personnalisé pour la protection et l'accompagnement de la famille du dirigeant. Parce que les affaires commencent et finissent toujours à la maison.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">👼</span>
            <span className="text-xl font-semibold text-indigo-900 tracking-tight">
              Contrat Ange Gardien
            </span>
          </div>
          <nav className="hidden sm:flex gap-8 text-sm text-indigo-700 font-medium">
            <a href="#offres" className="hover:text-indigo-900 transition-colors">
              Nos offres
            </a>
            <a href="#contact" className="hover:text-indigo-900 transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400 mb-4">
          Recrutement céleste officiel
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold text-indigo-900 leading-tight mb-6">
          Donnez un cadre légal<br />à votre ange gardien.
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
          Parce qu'une bonne protection mérite un bon contrat. Nous rédigeons pour vous
          des contrats de travail personnalisés pour votre ange gardien — avec sérieux,
          élégance, et une pointe de lumière divine.
        </p>
        <a
          href="#offres"
          className="inline-block bg-indigo-600 text-white font-semibold px-8 py-4 rounded-full shadow-md hover:bg-indigo-700 transition-colors"
        >
          Découvrir les contrats
        </a>
      </section>

      {/* Offres */}
      <section id="offres" className="max-w-5xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-indigo-900 text-center mb-4">
          Nos contrats disponibles
        </h2>
        <p className="text-center text-gray-500 text-sm mb-12">
          À partir de 19 € — disponibles en version numérique, impression luxe ou sous cadre.
        </p>
        <div className="grid gap-8 sm:grid-cols-3">
          {offres.map((offre) => (
            <div
              key={offre.slug}
              className="bg-white border border-indigo-100 rounded-2xl shadow-sm p-8 flex flex-col gap-5 hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg font-semibold text-indigo-900 leading-snug">
                {offre.titre}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed flex-1">
                {offre.description}
              </p>
              <div className="text-sm text-indigo-400 font-medium">À partir de 19 €</div>
              <a
                href={`/commander/${offre.slug}`}
                className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-full hover:bg-indigo-700 transition-colors text-center"
              >
                Commander
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-indigo-900 text-indigo-200 text-center py-10 text-sm">
        <p className="mb-1">
          © {new Date().getFullYear()} Contrat Ange Gardien — Tous droits réservés.
        </p>
        <p>Une initiative sérieuse, portée par des gens qui croient en la bonne étoile.</p>
      </footer>
    </div>
  );
}
