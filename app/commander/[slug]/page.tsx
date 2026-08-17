"use client";

import { notFound } from "next/navigation";
import { useState, use } from "react";

const contrats = {
  dirigeant: {
    titre: "Ange Gardien du Dirigeant",
    emoji: "🧭",
    description:
      "Ce contrat officialise la mission de votre ange gardien personnel en tant que chef d'entreprise. Il définit ses obligations de protection, de discernement stratégique et de transmission de signes favorables — le tout dans le respect des réglementations célestes en vigueur.",
    apercu: [
      "Article 1 — Identification des parties : L'Employeur (vous) et l'Ange Gardien (désigné ci-après « l'Agent Céleste »).",
      "Article 2 — Missions principales : veille permanente, inspiration dans les décisions stratégiques, protection lors des déplacements professionnels.",
      "Article 3 — Horaires : disponibilité 24h/24, 7j/7, jours fériés célestes inclus.",
      "Article 4 — Rémunération : en pensées bienveillantes et reconnaissance sincère.",
    ],
    temoignages: [
      {
        nom: "Marie-Claire D., PDG",
        texte:
          "Depuis que j'ai signé ce contrat, mes réunions se terminent toujours à l'heure. Coïncidence ? Je ne crois pas.",
      },
      {
        nom: "François B., Directeur commercial",
        texte:
          "J'ai encadré le contrat et je l'ai posé sur mon bureau. Mes équipes me demandent ce que c'est. L'ambiance s'est améliorée de 40 %.",
      },
      {
        nom: "Sophie L., Fondatrice de startup",
        texte:
          "Un cadeau original et touchant. Sérieusement, je l'ai offert à mon associé et il a adoré. On a même personnalisé le prénom de l'ange.",
      },
    ],
  },
  entreprise: {
    titre: "Ange Gardien de l'Entreprise",
    emoji: "🏛️",
    description:
      "Ce contrat place votre entreprise sous la protection officielle d'un ange gardien dédié. Il couvre l'harmonie des équipes, la bonne fortune des projets et la sérénité du bilan annuel — dans la limite des compétences célestes reconnues.",
    apercu: [
      "Article 1 — Identification des parties : L'Entreprise (raison sociale) et l'Ange Gardien Institutionnel.",
      "Article 2 — Périmètre de mission : ensemble des locaux, équipes, partenaires et projets en cours.",
      "Article 3 — Obligations : maintien d'une atmosphère bienveillante, protection contre les mauvaises énergies et les réunions inutiles.",
      "Article 4 — Durée : contrat à durée indéterminée, renouvelable par bonne volonté mutuelle.",
    ],
    temoignages: [
      {
        nom: "Laurent M., DRH",
        texte:
          "On l'a affiché dans la salle de pause. L'ambiance a changé. Nos indicateurs RH sont au vert depuis.",
      },
      {
        nom: "Isabelle T., Office Manager",
        texte:
          "Offert pour les 10 ans de l'entreprise. Tout le monde a ri, puis tout le monde a demandé à en avoir un aussi.",
      },
      {
        nom: "Thomas R., Associé",
        texte:
          "Un objet décoratif qui a du sens. C'est élégant, bien rédigé, et ça fait réfléchir sur ce qu'on veut vraiment pour son entreprise.",
      },
    ],
  },
  famille: {
    titre: "Ange Gardien de la Famille",
    emoji: "🏡",
    description:
      "Ce contrat confie la protection de votre famille à un ange gardien attentionné. Il encadre ses missions de veille affective, de soutien discret dans les moments difficiles et de célébration silencieuse des petits bonheurs du quotidien.",
    apercu: [
      "Article 1 — Identification des parties : La Famille (nommée ci-après « le Foyer ») et l'Ange Gardien Familial.",
      "Article 2 — Bénéficiaires : tous les membres du foyer, animaux de compagnie inclus (sous réserve de bonne conduite).",
      "Article 3 — Missions : protection nocturne, accompagnement scolaire spirituel, présence lors des grandes décisions familiales.",
      "Article 4 — Clause spéciale : intervention renforcée les dimanches matin et pendant les vacances scolaires.",
    ],
    temoignages: [
      {
        nom: "Nathalie P., mère de trois enfants",
        texte:
          "Je l'ai offert à mon mari pour son anniversaire. Il a ri. Puis il l'a encadré. Je crois qu'il y croit un peu.",
      },
      {
        nom: "Jean-Paul V., grand-père",
        texte:
          "Mes petits-enfants ont adoré l'idée. On a choisi ensemble le prénom de l'ange. C'est devenu un rituel familial.",
      },
      {
        nom: "Camille B., cadeau de mariage",
        texte:
          "Un cadeau de mariage original et élégant. Bien mieux qu'une cafetière. Et bien plus durable, apparemment.",
      },
    ],
  },
};

const niveaux = [
  {
    id: "pdf",
    label: "PDF Numérique",
    prix: "19 €",
    description: "Votre contrat personnalisé en haute définition, prêt à imprimer ou à partager.",
    icone: "📄",
  },
  {
    id: "impression",
    label: "PDF + Impression Luxe",
    prix: "39 €",
    description: "Le contrat imprimé sur papier premium 200g, expédié sous enveloppe élégante.",
    icone: "📜",
    recommande: true,
  },
  {
    id: "cadre",
    label: "PDF + Impression + Cadre",
    prix: "79 €",
    description: "L'édition collector : contrat imprimé, encadré et prêt à accrocher.",
    icone: "🖼️",
  },
];

type Slug = keyof typeof contrats;

export default function PageCommander({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);

  if (!(slug in contrats)) notFound();

  const contrat = contrats[slug as Slug];

  const [prenom, setPrenom] = useState("");
  const [nom, setNom] = useState("");
  const [entreprise, setEntreprise] = useState("");
  const [prenomAnge, setPrenomAnge] = useState("");
  const [missions, setMissions] = useState("");
  const [email, setEmail] = useState("");
  const [niveau, setNiveau] = useState("impression");
  const [adresse, setAdresse] = useState("");
  const [codePostal, setCodePostal] = useState("");
  const [ville, setVille] = useState("");
  const [loading, setLoading] = useState(false);

  const needsAdresse = niveau === "impression" || niveau === "cadre";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, niveau, prenom, nom, entreprise, prenomAnge, missions, email, adresse, codePostal, ville }),
    });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
    else setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center gap-4">
          <a href="/" className="text-indigo-400 hover:text-indigo-600 text-sm transition-colors">
            ← Retour
          </a>
          <div className="flex items-center gap-3">
            <span className="text-2xl">👼</span>
            <span className="text-lg font-semibold text-indigo-900">Contrat Ange Gardien</span>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-16 flex flex-col gap-16">

        {/* Titre */}
        <section className="text-center">
          <div className="text-5xl mb-4">{contrat.emoji}</div>
          <h1 className="text-3xl font-bold text-indigo-900 mb-4">
            {contrat.titre}
          </h1>
          <p className="text-gray-600 leading-relaxed max-w-xl mx-auto">
            {contrat.description}
          </p>
        </section>

        {/* Le concept */}
        <section className="bg-white border border-indigo-100 rounded-2xl p-8 shadow-sm">
          <h2 className="text-xl font-bold text-indigo-900 mb-4">Notre démarche</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Chez <strong>Contrat Ange Gardien</strong>, nous partons d'un constat simple :
            tout le monde mérite un protecteur dévoué. Mais sans cadre contractuel,
            comment s'assurer que cet ange est bien mobilisé ?
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            Nous rédigeons des contrats de travail symboliques, élégants et personnalisés,
            qui formalisent cette relation unique entre vous et votre gardien céleste.
            Chaque contrat est rédigé avec soin, dans un langage juridique sérieux —
            parce que l'humour n'exclut pas la qualité.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Ces documents sont pensés comme des <strong>cadeaux originaux</strong>,
            des <strong>objets de décoration significatifs</strong> ou simplement comme
            une belle façon de tourner une page avec intention et légèreté.
          </p>
        </section>

        {/* Aperçu du contrat */}
        <section>
          <h2 className="text-xl font-bold text-indigo-900 mb-6">Aperçu du contrat</h2>
          <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-8 font-mono text-sm text-indigo-900 leading-loose">
            <p className="font-bold text-center mb-6 text-base">
              CONTRAT DE TRAVAIL — {contrat.titre.toUpperCase()}
            </p>
            <p className="mb-4 text-indigo-500 text-xs text-center">
              [Document personnalisé — extrait non contractuel]
            </p>
            {contrat.apercu.map((ligne, i) => (
              <p key={i} className="mb-3 text-indigo-800">
                {ligne}
              </p>
            ))}
            <p className="mt-6 text-indigo-400 text-xs text-center">
              … Document complet disponible après commande …
            </p>
          </div>
        </section>

        {/* Témoignages */}
        <section>
          <h2 className="text-xl font-bold text-indigo-900 mb-6">Ce qu'ils en disent</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {contrat.temoignages.map((t) => (
              <div
                key={t.nom}
                className="bg-white border border-indigo-100 rounded-2xl p-6 shadow-sm flex flex-col gap-3"
              >
                <p className="text-gray-600 text-sm leading-relaxed italic">
                  « {t.texte} »
                </p>
                <p className="text-indigo-700 font-semibold text-sm">— {t.nom}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Formulaire de personnalisation */}
        <section className="bg-white border border-indigo-100 rounded-2xl p-8 shadow-sm">
          <h2 className="text-xl font-bold text-indigo-900 mb-2">
            Personnalisez votre contrat
          </h2>
          <p className="text-gray-500 text-sm mb-8">
            Remplissez les informations ci-dessous. Votre contrat sera généré et envoyé
            selon le format choisi.
          </p>

          <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
            {/* Infos personnelles */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-indigo-900">Votre prénom</label>
                <input
                  type="text"
                  placeholder="Ex : Sophie"
                  value={prenom}
                  onChange={(e) => setPrenom(e.target.value)}
                  required
                  className="border border-indigo-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-300"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-indigo-900">Votre nom</label>
                <input
                  type="text"
                  placeholder="Ex : Martin"
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                  required
                  className="border border-indigo-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-300"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-indigo-900">
                Nom de l'entreprise ou de la famille
              </label>
              <input
                type="text"
                placeholder="Ex : Groupe Martin & Associés"
                value={entreprise}
                onChange={(e) => setEntreprise(e.target.value)}
                className="border border-indigo-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-300"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-indigo-900">
                Prénom de votre ange gardien <span className="text-indigo-300">(facultatif)</span>
              </label>
              <input
                type="text"
                placeholder="Ex : Raphaël, Lumiel, Céleste…"
                value={prenomAnge}
                onChange={(e) => setPrenomAnge(e.target.value)}
                className="border border-indigo-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-300"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-indigo-900">
                Missions particulières <span className="text-indigo-300">(facultatif)</span>
              </label>
              <textarea
                rows={3}
                placeholder="Ex : veiller sur mes négociations commerciales, inspirer mon équipe les lundis matin…"
                value={missions}
                onChange={(e) => setMissions(e.target.value)}
                className="border border-indigo-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-300 resize-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-indigo-900">Votre email</label>
              <input
                type="email"
                placeholder="sophie.martin@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="border border-indigo-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-300"
              />
            </div>

            {/* Adresse postale — uniquement pour impression et cadre */}
            {needsAdresse && (
              <div className="flex flex-col gap-4 bg-indigo-50 border border-indigo-200 rounded-xl p-5">
                <p className="text-sm font-semibold text-indigo-900">
                  📦 Adresse de livraison
                </p>
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-indigo-900">Adresse</label>
                  <input
                    type="text"
                    placeholder="Ex : 12 rue des Séraphins"
                    value={adresse}
                    onChange={(e) => setAdresse(e.target.value)}
                    required={needsAdresse}
                    className="border border-indigo-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-indigo-900">Code postal</label>
                    <input
                      type="text"
                      placeholder="75001"
                      value={codePostal}
                      onChange={(e) => setCodePostal(e.target.value)}
                      required={needsAdresse}
                      className="border border-indigo-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-indigo-900">Ville</label>
                    <input
                      type="text"
                      placeholder="Paris"
                      value={ville}
                      onChange={(e) => setVille(e.target.value)}
                      required={needsAdresse}
                      className="border border-indigo-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Choix du niveau */}
            <div className="flex flex-col gap-3">
              <label className="text-sm font-medium text-indigo-900">Choisissez votre formule</label>
              <div className="grid gap-4 sm:grid-cols-3">
                {niveaux.map((n) => (
                  <label
                    key={n.id}
                    className={`relative flex flex-col gap-2 border rounded-xl p-5 cursor-pointer hover:border-indigo-400 transition-colors ${
                      niveau === n.id
                        ? "border-indigo-600 bg-indigo-50"
                        : "border-indigo-200"
                    }`}
                  >
                    <input
                      type="radio"
                      name="niveau"
                      value={n.id}
                      checked={niveau === n.id}
                      onChange={() => setNiveau(n.id)}
                      className="sr-only"
                    />
                    {n.recommande && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-semibold px-3 py-0.5 rounded-full">
                        Recommandé
                      </span>
                    )}
                    <span className="text-2xl">{n.icone}</span>
                    <span className="font-semibold text-indigo-900 text-sm">{n.label}</span>
                    <span className="text-gray-500 text-xs leading-snug">{n.description}</span>
                    <span className="text-indigo-600 font-bold text-lg mt-1">{n.prix}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 text-white font-semibold py-4 rounded-full hover:bg-indigo-700 transition-colors text-base mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Redirection vers le paiement…" : "Valider et procéder au paiement"}
            </button>

            <p className="text-center text-xs text-gray-400">
              Paiement sécurisé — Votre contrat vous sera envoyé par email sous 24h.
            </p>
          </form>
        </section>

      </div>

      {/* Footer */}
      <footer className="bg-indigo-900 text-indigo-200 text-center py-10 text-sm mt-8">
        <p className="mb-1">
          © {new Date().getFullYear()} Contrat Ange Gardien — Tous droits réservés.
        </p>
        <p>Une initiative sérieuse, portée par des gens qui croient en la bonne étoile.</p>
      </footer>
    </div>
  );
}
