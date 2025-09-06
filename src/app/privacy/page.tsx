export default function Page() {
  return (
    <main className="mx-auto max-w-3xl p-6 prose prose-invert">
      <h1>Politique de confidentialité</h1>

      <h2>Données collectées</h2>
      <p>
        Nous collectons les adresses e-mail via nos formulaires (Formspree) pour vous envoyer des
        informations sur MythGenius (actualités, accès anticipés).
      </p>

      <h2>Base légale</h2>
      <p>
        Le traitement repose sur votre consentement (art. 6(1)(a) RGPD). Vous pouvez retirer votre
        consentement à tout moment.
      </p>

      <h2>Durée de conservation</h2>
      <p>
        Vos e-mails sont conservés pendant la durée nécessaire à l’envoi d’informations, puis
        supprimés ou anonymisés.
      </p>

      <h2>Destinataires</h2>
      <p>
        Vos données sont accessibles aux personnes habilitées par MythGenius et à notre prestataire
        de collecte (Formspree). Elles ne sont ni vendues ni louées.
      </p>

      <h2>Transferts hors UE</h2>
      <p>
        Formspree et l’hébergeur (Vercel) peuvent impliquer des transferts hors UE. Nous veillons à
        ce que des garanties adéquates soient en place.
      </p>

      <h2>Vos droits</h2>
      <ul>
        <li>Accès, rectification, effacement</li>
        <li>Limitation et opposition au traitement</li>
        <li>Portabilité des données</li>
      </ul>
      <p>
        Pour exercer vos droits :{" "}
        <a href="mailto:contact@mythgenius.com">contact@mythgenius.com</a>
      </p>

      <h2>Sécurité</h2>
      <p>
        Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger
        vos données.
      </p>

      <h2>Contact DPO</h2>
      <p>
        Pour toute question, écrivez à :{" "}
        <a href="mailto:contact@mythgenius.com">contact@mythgenius.com</a>
      </p>
    </main>
  );
}
