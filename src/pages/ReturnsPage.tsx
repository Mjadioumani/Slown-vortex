import { SimplePage } from './SimplePage';

export function ReturnsPage() {
  return (
    <SimplePage
      breadcrumb="Retours & Remboursements"
      title="Retours & Remboursements"
      intro="Nos pièces sont thrift et vintage : chacune a son caractère. Si un article ne convient vraiment pas, on trouve une solution."
      sections={[
        {
          heading: 'Délai de retour',
          body: 'Vous avez 14 jours après réception pour demander un échange ou un retour.',
        },
        {
          heading: 'Conditions',
          body: [
            'Article non porté et non lavé',
            "Étiquettes d'origine conservées lorsqu'il y en a",
            'Erreur de taille, défaut non mentionné, ou article différent de la description',
          ],
        },
        {
          heading: 'Comment faire une demande',
          body: [
            'Contactez-nous sur WhatsApp au +225 01 70 50 59 03 ou via la page Contact.',
            'Indiquez votre nom, l\'article concerné et la raison du retour.',
            "On organise ensemble le retour ou l'échange.",
          ],
        },
        {
          heading: 'Remboursement',
          body: "Une fois l'article reçu et vérifié, le remboursement est effectué sous 5 à 7 jours ouvrés, par le même moyen de paiement utilisé lors de la commande.",
        },
      ]}
    />
  );
}
