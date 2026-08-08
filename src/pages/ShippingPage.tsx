import { SimplePage } from './SimplePage';

export function ShippingPage() {
  return (
    <SimplePage
      breadcrumb="Livraison"
      title="Livraison"
      intro="Toutes nos commandes sont préparées à Abidjan et expédiées partout en Côte d'Ivoire."
      sections={[
        {
          heading: 'Zones et délais',
          body: [
            "Abidjan (toutes communes) : 24 à 48h ouvrées",
            "Autres villes de Côte d'Ivoire : 3 à 5 jours ouvrés",
            'Les délais démarrent après confirmation de la commande sur WhatsApp.',
          ],
        },
        {
          heading: 'Frais de livraison',
          body: "Livraison gratuite dès 15 000 FCFA d'achat. En dessous de ce montant, un forfait de livraison vous est communiqué avant la confirmation finale de la commande.",
        },
        {
          heading: 'Comment ça se passe',
          body: [
            'Vous composez votre panier sur le site.',
            'Vous cliquez sur "Payer" ou "Discuter avec le vendeur" : le récapitulatif part directement sur notre WhatsApp.',
            "On confirme ensemble l'adresse, le mode de paiement et le créneau de livraison.",
          ],
        },
        {
          heading: 'Une question sur votre livraison ?',
          body: 'Écrivez-nous au +225 01 70 50 59 03 ou via la page Contact, en précisant votre nom et les articles commandés.',
        },
      ]}
    />
  );
}
