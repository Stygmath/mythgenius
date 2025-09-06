export default function Page() {
  return (
    <main className="mx-auto max-w-3xl p-6 prose prose-invert">
      <h1>Mentions légales</h1>

      <h2>Éditeur du site</h2>
      <p>
        <strong>MythGenius</strong> — Entrepreneur individuel<br />
        SIREN : 508 549 532<br />
        Adresse : 198 Rue de Bruxelles, Bâtiment C5, 53100 Mayenne, France<br />
        Contact : <a href="mailto:contact@mythgenius.com">contact@mythgenius.com</a>
      </p>

      <h2>Directeur de la publication</h2>
      <p>Teddy Duchemin</p>

      <h2>Hébergement</h2>
      <p>
        Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA<br />
        Site : <a href="https://vercel.com">vercel.com</a>
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        Le site, sa structure, ses textes, visuels et logos sont protégés par le droit de la
        propriété intellectuelle. Toute reproduction non autorisée est interdite.
      </p>

      <h2>Données personnelles</h2>
      <p>
        Les informations collectées via les formulaires (emails) sont utilisées pour l’envoi
        d’actualités et d’accès anticipés. Vous pouvez demander l’accès ou la suppression de vos
        données à l’adresse ci-dessus. Voir la{" "}
        <a href="/privacy">Politique de confidentialité</a>.
      </p>
    </main>
  );
}
