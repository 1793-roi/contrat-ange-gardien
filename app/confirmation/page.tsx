"use client";

import { useEffect, useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function ConfirmationContenu() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [statut, setStatut] = useState<"envoi" | "ok" | "erreur">("envoi");
  const dejaEnvoye = useRef(false);

  useEffect(() => {
    if (!sessionId || dejaEnvoye.current) return;
    dejaEnvoye.current = true;

    fetch("/api/send-contract", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
    })
      .then((res) => res.json())
      .then((data) => setStatut(data.success ? "ok" : "erreur"))
      .catch(() => setStatut("erreur"));
  }, [sessionId]);

  return (
    <div className="bg-white border border-indigo-100 rounded-2xl shadow-sm p-12 max-w-lg w-full text-center flex flex-col gap-6">
      {statut === "envoi" && (
        <>
          <div className="text-5xl animate-pulse">☁️</div>
          <h1 className="text-2xl font-bold text-indigo-900">
            Préparation de votre contrat…
          </h1>
          <p className="text-gray-500 text-sm">
            Votre ange gardien prend connaissance de sa mission. Un instant.
          </p>
        </>
      )}

      {statut === "ok" && (
        <>
          <div className="text-6xl">✨</div>
          <h1 className="text-2xl font-bold text-indigo-900">
            Votre contrat a été envoyé !
          </h1>
          <p className="text-gray-600 leading-relaxed">
            Merci pour votre commande. Votre ange gardien a été officiellement recruté
            et prend ses fonctions dès maintenant.
          </p>
          <p className="text-gray-500 text-sm leading-relaxed">
            Consultez votre boîte email — votre contrat personnalisé en PDF vous y attend.
            Si vous avez opté pour la version imprimée ou encadrée, un email de suivi
            vous sera envoyé séparément.
          </p>
          <div className="bg-indigo-50 rounded-xl p-4 text-indigo-700 text-sm">
            Une pensée bienveillante suffit à activer le contrat. ☁️
          </div>
          <a
            href="/"
            className="inline-block bg-indigo-600 text-white font-semibold px-8 py-3 rounded-full hover:bg-indigo-700 transition-colors"
          >
            Retour à l'accueil
          </a>
        </>
      )}

      {statut === "erreur" && (
        <>
          <div className="text-5xl">😇</div>
          <h1 className="text-2xl font-bold text-indigo-900">
            Votre paiement a bien été reçu
          </h1>
          <p className="text-gray-600 leading-relaxed">
            Votre commande est confirmée. En revanche, l'envoi automatique du contrat
            a rencontré un petit nuage. Votre contrat vous sera envoyé manuellement
            dans les 24 heures.
          </p>
          <a
            href="/"
            className="inline-block bg-indigo-600 text-white font-semibold px-8 py-3 rounded-full hover:bg-indigo-700 transition-colors"
          >
            Retour à l'accueil
          </a>
        </>
      )}
    </div>
  );
}

export default function PageConfirmation() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white font-sans flex flex-col">
      <header className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center gap-3">
          <span className="text-2xl">👼</span>
          <span className="text-lg font-semibold text-indigo-900">Contrat Ange Gardien</span>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center px-6 py-24">
        <Suspense>
          <ConfirmationContenu />
        </Suspense>
      </div>

      <footer className="bg-indigo-900 text-indigo-200 text-center py-8 text-sm">
        <p>© {new Date().getFullYear()} Contrat Ange Gardien — Tous droits réservés.</p>
      </footer>
    </div>
  );
}
