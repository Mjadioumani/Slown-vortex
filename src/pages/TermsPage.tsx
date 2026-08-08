import { SimplePage } from './SimplePage';

export function TermsPage() {
  return (
    <SimplePage
      breadcrumb="Conditions générales"
      title="Conditions générales"
      intro="En passant commande auprès de SLOWN VORTEX, vous acceptez les conditions ci-dessous."
      sections={[
        {
          heading: 'Commandes',
          body: "Le site vitrine permet de composer un panier. La commande est finalisée par échange sur WhatsApp, où le récapitulatif (articles, tailles, couleurs, quantités, total) est confirmé avant paiement.",
        },
        {
          heading: 'Prix',
          body: 'Tous les prix affichés sont en Francs CFA (FCFA), toutes taxes comprises, et peuvent évoluer sans préavis.',
        },
        {
          heading: 'Disponibilité',
          body: "Nos pièces étant thrift et vintage, certaines sont uniques ou en stock très limité. La disponibilité indiquée sur le site peut évoluer entre l'ajout au panier et la confirmation de commande.",
        },
        {
          heading: 'Paiement',
          body: 'Les modalités de paiement (mobile money, espèces à la livraison, etc.) sont convenues directement avec le vendeur lors de la confirmation sur WhatsApp.',
        },
        {
          heading: 'Droit applicable',
          body: "Les présentes conditions sont régies par le droit ivoirien. Pour tout litige, contactez-nous d'abord à l'amiable via hello@slownvortex.com.",
        },
      ]}
    />
  );
}
