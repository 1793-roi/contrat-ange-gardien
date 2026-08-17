import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

const prix: Record<string, Record<string, number>> = {
  dirigeant: { pdf: 1900, impression: 3900, cadre: 7900 },
  entreprise: { pdf: 1900, impression: 3900, cadre: 7900 },
  famille: { pdf: 1900, impression: 3900, cadre: 7900 },
};

const labels: Record<string, string> = {
  pdf: "PDF Numérique",
  impression: "PDF + Impression Luxe",
  cadre: "PDF + Impression + Cadre",
};

const titres: Record<string, string> = {
  dirigeant: "Ange Gardien du Dirigeant",
  entreprise: "Ange Gardien de l'Entreprise",
  famille: "Ange Gardien de la Famille",
};

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { slug, niveau, prenom, nom, entreprise, prenomAnge, missions, adresse, codePostal, ville } = body;

  if (!slug || !niveau || !prix[slug]?.[niveau]) {
    return NextResponse.json({ error: "Paramètres invalides" }, { status: 400 });
  }

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "payment",
    line_items: [
      {
        price_data: {
          currency: "eur",
          unit_amount: prix[slug][niveau],
          product_data: {
            name: `Contrat de Travail — ${titres[slug]}`,
            description: `Formule : ${labels[niveau]}`,
          },
        },
        quantity: 1,
      },
    ],
    metadata: { slug, niveau, prenom, nom, entreprise, prenomAnge, missions, adresse: adresse ?? "", codePostal: codePostal ?? "", ville: ville ?? "" },
    success_url: `${req.headers.get("origin")}/confirmation?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${req.headers.get("origin")}/commander/${slug}`,
  });

  return NextResponse.json({ url: session.url });
}
