import { SimplePage } from './SimplePage';

export function PrivacyPage() {
  return (
    <SimplePage
      breadcrumb="Politique de confidentialité"
      title="Politique de confidentialité"
      intro="Cette page explique quelles informations nous collectons et comment nous les utilisons."
      sections={[
        {
          heading: 'Données collectées',
          body: [
            'Nom et prénom',
            'Numéro de téléphone et adresse (pour la livraison)',
            'Adresse email (si vous utilisez le formulaire de contact)',
            'Contenu de votre panier (articles, tailles, couleurs, quantités)',
          ],
        },
        {
          heading: 'Pourquoi ces données',
          body: "Elles servent uniquement à traiter vos commandes envoyées via WhatsApp, à vous livrer, et à répondre à vos messages. Nous ne collectons rien d'autre.",
        },
        {
          heading: 'Partage des données',
          body: "Vos informations ne sont ni vendues ni partagées avec des tiers. Elles restent entre vous et SLOWN VORTEX.",
        },
        {
          heading: 'Vos droits',
          body: 'Vous pouvez demander à tout moment la suppression de vos informations en nous écrivant à hello@slownvortex.com.',
        },
      ]}
    />
  );
}
