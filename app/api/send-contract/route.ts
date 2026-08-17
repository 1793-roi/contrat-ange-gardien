import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import { Resend } from "resend";
import {
  Document, Packer, Paragraph, TextRun, AlignmentType,
  BorderStyle, HeadingLevel, Header, Footer, PageNumber,
} from "docx";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const resend = new Resend(process.env.RESEND_API_KEY!);

const titres: Record<string, string> = {
  dirigeant: "Ange Gardien du Dirigeant",
  entreprise: "Ange Gardien de l'Entreprise",
  famille: "Ange Gardien de la Famille",
};

const niveauxLabel: Record<string, string> = {
  pdf: "PDF Numérique",
  impression: "PDF + Impression Luxe",
  cadre: "PDF + Impression + Cadre",
};

const missionsParDefaut: Record<string, string[]> = {
  dirigeant: [
    "Veille permanente sur les décisions stratégiques de l'Employeur",
    "Assistance et inspiration lors des négociations importantes",
    "Protection lors de tous les déplacements professionnels",
    "Transmission de signes favorables en cas de doute",
  ],
  entreprise: [
    "Protection de l'ensemble des locaux et des équipes",
    "Maintien de l'harmonie et de la bienveillance au sein de l'entreprise",
    "Veille sur les projets en cours et à venir",
    "Rayonnement positif sur les partenaires et clients",
  ],
  famille: [
    "Protection bienveillante de tous les membres du foyer",
    "Accompagnement discret dans les moments difficiles",
    "Célébration silencieuse des petits bonheurs du quotidien",
    "Veille nocturne et soutien lors des grandes décisions familiales",
  ],
};

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if ((current + " " + word).trim().length > maxChars) {
      if (current) lines.push(current.trim());
      current = word;
    } else {
      current = (current + " " + word).trim();
    }
  }
  if (current) lines.push(current.trim());
  return lines;
}

async function genererWord(meta: Record<string, string>): Promise<Buffer> {
  const { slug, prenom, nom, entreprise, prenomAnge, missions, niveau } = meta;

  const nomComplet = `${prenom} ${nom}`.trim() || "le Soussigné";
  const nomAnge = prenomAnge?.trim() || "Ange Gardien";
  const nomEntite = entreprise?.trim() || nomComplet;
  const formule = niveauxLabel[niveau] ?? niveau;
  const dateStr = new Date().toLocaleDateString("fr-FR");
  const ref = `AG-${slug.toUpperCase()}-${Date.now().toString().slice(-6)}`;

  const missionsList = missions?.trim()
    ? missions.split(/[,.\n]+/).map((m: string) => m.trim()).filter(Boolean)
    : missionsParDefaut[slug] ?? [];

  const bordureSection = {
    bottom: { style: BorderStyle.SINGLE, size: 4, color: "3730A3", space: 6 },
  };

  const article = (titre: string, lignes: string[]) => [
    new Paragraph({
      heading: HeadingLevel.HEADING_2,
      border: bordureSection,
      spacing: { before: 320, after: 120 },
      children: [new TextRun({ text: titre, bold: true, color: "3730A3", size: 24 })],
    }),
    ...lignes.map((ligne) =>
      new Paragraph({
        spacing: { after: 100 },
        children: [new TextRun({ text: ligne, size: 22 })],
      })
    ),
  ];

  const doc = new Document({
    sections: [{
      properties: {
        page: {
          size: { width: 11906, height: 16838 },
          margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
        },
      },
      headers: {
        default: new Header({
          children: [
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              children: [new TextRun({ text: "Contrat Ange Gardien", color: "3730A3", size: 18, italics: true })],
            }),
          ],
        }),
      },
      footers: {
        default: new Footer({
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [
                new TextRun({ text: "contrat-ange-gardien.fr  —  Document à valeur symbolique  —  Page ", size: 16, color: "999999" }),
                new TextRun({ children: [PageNumber.CURRENT], size: 16, color: "999999" }),
              ],
            }),
          ],
        }),
      },
      children: [
        // Titre principal
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 80 },
          children: [new TextRun({ text: "CONTRAT DE TRAVAIL", bold: true, size: 36, color: "1E1B4B" })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 80 },
          children: [new TextRun({ text: `Ange Gardien — ${titres[slug] ?? slug}`, size: 26, italics: true, color: "6366F1" })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 400 },
          children: [new TextRun({ text: `Réf. ${ref}  —  Émis le ${dateStr}`, size: 18, color: "9CA3AF" })],
        }),

        // Articles
        ...article("Article 1 — Identification des parties", [
          `Employeur : ${nomComplet}, agissant au nom de ${nomEntite}.`,
          `Agent Céleste : ${nomAnge}, entité bienveillante de plein droit.`,
        ]),
        ...article("Article 2 — Missions confiées", missionsList.map((m: string) => `• ${m}`)),
        ...article("Article 3 — Conditions d'exercice", [
          "L'Ange Gardien s'engage à exercer ses fonctions avec bienveillance, discernement et discrétion,",
          "24 heures sur 24, 7 jours sur 7, jours fériés célestes inclus.",
        ]),
        ...article("Article 4 — Rémunération", [
          "L'Ange Gardien sera rémunéré en pensées bienveillantes, gratitude sincère,",
          "et reconnaissance intérieure. Toute prière spontanée sera considérée comme prime exceptionnelle.",
        ]),
        ...article("Article 5 — Durée et résiliation", [
          "Le présent contrat est conclu pour une durée indéterminée, prenant effet à la date d'émission.",
          "La résiliation est soumise à validation par les instances célestes compétentes.",
        ]),
        ...article("Article 6 — Formule souscrite", [
          `L'Employeur a opté pour la formule : ${formule}.`,
        ]),

        // Signatures
        new Paragraph({ spacing: { before: 600, after: 200 }, children: [new TextRun({ text: "Signatures des parties", bold: true, size: 22, color: "3730A3" })] }),
        new Paragraph({
          children: [
            new TextRun({ text: `L'Employeur : ${nomComplet}`, size: 22 }),
            new TextRun({ text: "          " }),
            new TextRun({ text: `L'Ange Gardien : ${nomAnge}`, size: 22 }),
          ],
        }),
        new Paragraph({ spacing: { before: 600 }, children: [new TextRun({ text: "Signature : ________________________", size: 22, color: "9CA3AF" })] }),
      ],
    }],
  });

  return Packer.toBuffer(doc);
}

async function genererPDF(meta: Record<string, string>): Promise<Uint8Array> {
  const { slug, prenom, nom, entreprise, prenomAnge, missions, niveau } = meta;

  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595, 842]); // A4
  const { width, height } = page.getSize();

  const fontRegular = await pdfDoc.embedFont(StandardFonts.TimesRoman);
  const fontBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
  const fontItalic = await pdfDoc.embedFont(StandardFonts.TimesRomanItalic);

  const indigo = rgb(0.25, 0.2, 0.7);
  const noir = rgb(0.1, 0.1, 0.1);
  const gris = rgb(0.4, 0.4, 0.4);

  // Bandeau supérieur
  page.drawRectangle({ x: 0, y: height - 70, width, height: 70, color: indigo });

  page.drawText("CONTRAT DE TRAVAIL", {
    x: 50, y: height - 35,
    size: 18, font: fontBold, color: rgb(1, 1, 1),
  });
  page.drawText(`Ange Gardien — ${titres[slug] ?? slug}`, {
    x: 50, y: height - 55,
    size: 11, font: fontItalic, color: rgb(0.85, 0.85, 1),
  });

  // Numéro de contrat
  const dateStr = new Date().toLocaleDateString("fr-FR");
  const ref = `AG-${slug.toUpperCase()}-${Date.now().toString().slice(-6)}`;
  page.drawText(`Réf. ${ref} — Émis le ${dateStr}`, {
    x: 50, y: height - 95,
    size: 9, font: fontItalic, color: gris,
  });

  // Ligne de séparation
  page.drawLine({ start: { x: 50, y: height - 105 }, end: { x: width - 50, y: height - 105 }, thickness: 0.5, color: indigo });

  let y = height - 130;
  const left = 50;
  const lineH = 18;

  const article = (titre: string, lignes: string[]) => {
    page.drawText(titre, { x: left, y, size: 11, font: fontBold, color: indigo });
    y -= lineH;
    for (const ligne of lignes) {
      const wrapped = wrapText(ligne, 85);
      for (const w of wrapped) {
        page.drawText(w, { x: left + 10, y, size: 10, font: fontRegular, color: noir });
        y -= lineH;
      }
    }
    y -= 8;
  };

  const nomComplet = `${prenom} ${nom}`.trim() || "le Soussigné";
  const nomAnge = prenomAnge?.trim() || "Ange Gardien";
  const nomEntite = entreprise?.trim() || nomComplet;
  const formule = niveauxLabel[niveau] ?? niveau;

  article("Article 1 — Identification des parties", [
    `Employeur : ${nomComplet} (ci-après « l'Employeur »), agissant au nom de ${nomEntite}.`,
    `Agent Céleste : ${nomAnge} (ci-après « l'Ange Gardien »), entité bienveillante de plein droit.`,
  ]);

  const missionsList = missions?.trim()
    ? missions.split(/[,.\n]+/).map((m: string) => m.trim()).filter(Boolean)
    : missionsParDefaut[slug] ?? [];

  article("Article 2 — Missions confiées", missionsList.map((m: string) => `• ${m}`));

  article("Article 3 — Conditions d'exercice", [
    "L'Ange Gardien s'engage à exercer ses fonctions avec bienveillance, discernement et discrétion,",
    "24 heures sur 24, 7 jours sur 7, jours fériés célestes inclus.",
    "Aucune heure supplémentaire ne sera exigée au-delà du raisonnable.",
  ]);

  article("Article 4 — Rémunération", [
    "L'Ange Gardien sera rémunéré en pensées bienveillantes, gratitude sincère,",
    "et reconnaissance intérieure. Toute prière spontanée sera considérée comme prime exceptionnelle.",
  ]);

  article("Article 5 — Durée et résiliation", [
    "Le présent contrat est conclu pour une durée indéterminée, prenant effet à la date d'émission.",
    "Il peut être renouvelé par simple volonté de l'Employeur. La résiliation est soumise",
    "à validation par les instances célestes compétentes.",
  ]);

  article("Article 6 — Formule souscrite", [
    `L'Employeur a opté pour la formule : ${formule}.`,
    "Le contrat sera remis selon les modalités correspondantes dans un délai de 24 heures.",
  ]);

  // Signatures
  y -= 10;
  page.drawLine({ start: { x: left, y }, end: { x: width - left, y }, thickness: 0.5, color: rgb(0.8, 0.8, 0.8) });
  y -= 25;

  page.drawText("Signatures des parties :", { x: left, y, size: 10, font: fontBold, color: indigo });
  y -= 25;

  page.drawText("L'Employeur :", { x: left, y, size: 10, font: fontBold, color: noir });
  page.drawText(nomComplet, { x: left, y: y - 18, size: 10, font: fontItalic, color: gris });

  page.drawText("L'Ange Gardien :", { x: width / 2, y, size: 10, font: fontBold, color: noir });
  page.drawText(nomAnge, { x: width / 2, y: y - 18, size: 10, font: fontItalic, color: gris });

  // Pied de page
  page.drawRectangle({ x: 0, y: 0, width, height: 35, color: indigo });
  page.drawText("Contrat Ange Gardien — contrat-ange-gardien.fr — Document officiel à valeur symbolique", {
    x: 50, y: 13, size: 8, font: fontItalic, color: rgb(0.8, 0.8, 1),
  });

  return pdfDoc.save();
}

export async function POST(req: NextRequest) {
  const { sessionId } = await req.json();

  if (!sessionId) {
    return NextResponse.json({ error: "Session manquante" }, { status: 400 });
  }

  // Récupère les métadonnées depuis Stripe
  const session = await stripe.checkout.sessions.retrieve(sessionId);
  const meta = session.metadata ?? {};
  const email = session.customer_details?.email ?? meta.email;

  if (!email) {
    return NextResponse.json({ error: "Email introuvable" }, { status: 400 });
  }

  // Génère le PDF et le Word
  const pdfBytes = await genererPDF(meta);
  const pdfBase64 = Buffer.from(pdfBytes).toString("base64");
  const wordBuffer = await genererWord(meta);
  const wordBase64 = wordBuffer.toString("base64");

  const nomComplet = `${meta.prenom ?? ""} ${meta.nom ?? ""}`.trim() || "cher client";
  const nomAnge = meta.prenomAnge?.trim() || "Lumiel";
  const titreContrat = titres[meta.slug] ?? "Ange Gardien";

  // Notification interne pour toutes les commandes
  {
    await resend.emails.send({
      from: "Contrat Ange Gardien <onboarding@resend.dev>",
      to: "henry.derambures@gmail.com",
      subject: `🚚 Nouvelle commande physique — ${titreContrat} (${niveauxLabel[meta.niveau]})`,
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; color: #1a1a2e;">
          <div style="background: #3730a3; padding: 20px; border-radius: 8px 8px 0 0;">
            <h2 style="color: white; margin: 0;">📦 Nouvelle commande à expédier</h2>
          </div>
          <div style="padding: 25px; background: #f8f7ff; border-radius: 0 0 8px 8px;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr><td style="padding: 8px 0; color: #6366f1; font-weight: bold; width: 160px;">Contrat</td><td>${titreContrat}</td></tr>
              <tr><td style="padding: 8px 0; color: #6366f1; font-weight: bold;">Formule</td><td>${niveauxLabel[meta.niveau]}</td></tr>
              <tr><td style="padding: 8px 0; color: #6366f1; font-weight: bold;">Client</td><td>${nomComplet}</td></tr>
              <tr><td style="padding: 8px 0; color: #6366f1; font-weight: bold;">Email client</td><td>${email}</td></tr>
              ${meta.adresse ? `
              <tr><td style="padding: 8px 0; color: #6366f1; font-weight: bold;">Adresse</td><td>${meta.adresse}</td></tr>
              <tr><td style="padding: 8px 0; color: #6366f1; font-weight: bold;">Code postal</td><td>${meta.codePostal}</td></tr>
              <tr><td style="padding: 8px 0; color: #6366f1; font-weight: bold;">Ville</td><td>${meta.ville}</td></tr>
              ` : ""}
              ${meta.prenomAnge ? `<tr><td style="padding: 8px 0; color: #6366f1; font-weight: bold;">Ange gardien</td><td>${meta.prenomAnge}</td></tr>` : ""}
              ${meta.missions ? `<tr><td style="padding: 8px 0; color: #6366f1; font-weight: bold;">Missions</td><td>${meta.missions}</td></tr>` : ""}
            </table>
            <p style="margin-top: 20px; font-size: 13px; color: #9ca3af;">
              Le contrat PDF est en pièce jointe. Merci de préparer l'envoi physique.
            </p>
          </div>
        </div>
      `,
      attachments: [
        { filename: `contrat-ange-gardien-${meta.slug}.pdf`, content: pdfBase64 },
        { filename: `contrat-ange-gardien-${meta.slug}.docx`, content: wordBase64 },
      ],
    });
  }

  // Envoie l'email
  await resend.emails.send({
    from: "Contrat Ange Gardien <onboarding@resend.dev>",
    to: email,
    subject: `Votre contrat — ${titreContrat}`,
    html: `
      <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; color: #1a1a2e;">
        <div style="background: #3730a3; padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 22px;">👼 Contrat Ange Gardien</h1>
        </div>
        <div style="padding: 30px; background: #f8f7ff; border-radius: 0 0 8px 8px;">
          <p style="font-size: 16px;">Bonjour <strong>${nomComplet}</strong>,</p>
          <p>Votre contrat a bien été enregistré. <strong>${nomAnge}</strong> prend officiellement ses fonctions dès aujourd'hui.</p>
          <p>Vous trouverez en pièce jointe votre contrat personnalisé au format PDF.</p>
          ${meta.niveau === "impression" || meta.niveau === "cadre"
            ? `<p style="background: #e0e7ff; padding: 15px; border-radius: 6px; margin: 20px 0;">
                📦 <strong>Votre commande physique</strong> est en cours de préparation. Vous recevrez un email de suivi avec les informations d'expédition.
               </p>`
            : ""}
          <p style="color: #6366f1; font-style: italic; margin-top: 30px;">
            "Une pensée bienveillante suffit à activer le contrat." ☁️
          </p>
          <hr style="border: none; border-top: 1px solid #e0e7ff; margin: 20px 0;">
          <p style="font-size: 12px; color: #9ca3af; text-align: center;">
            Contrat Ange Gardien — Document à valeur symbolique
          </p>
        </div>
      </div>
    `,
    attachments: [
      {
        filename: `contrat-ange-gardien-${meta.slug}.pdf`,
        content: pdfBase64,
      },
    ],
  });

  return NextResponse.json({ success: true });
}
