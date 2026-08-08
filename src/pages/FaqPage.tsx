import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useStore } from '../store';

const FAQS: { question: string; answer: string }[] = [
  {
    question: 'Comment commander sur SLOWN VORTEX ?',
    answer: "Ajoutez vos articles au panier, puis cliquez sur \"Payer\" ou \"Discuter avec le vendeur\". Le récapitulatif (articles, tailles, couleurs, total) part directement sur notre WhatsApp pour finaliser la commande.",
  },
  {
    question: 'Quels sont les délais de livraison ?',
    answer: '24 à 48h ouvrées à Abidjan, 3 à 5 jours ouvrés pour le reste de la Côte d\'Ivoire. Voir la page Livraison pour le détail.',
  },
  {
    question: 'La livraison est-elle gratuite ?',
    answer: "Oui, dès 15 000 FCFA d'achat. En dessous, un forfait de livraison vous est communiqué avant la confirmation de la commande.",
  },
  {
    question: 'Puis-je retourner ou échanger un article ?',
    answer: "Oui, sous 14 jours après réception, si l'article n'a pas été porté ni lavé. Voir la page Retours & Remboursements pour la marche à suivre.",
  },
  {
    question: 'Quels moyens de paiement acceptez-vous ?',
    answer: 'Mobile money ou espèces à la livraison. Les modalités sont confirmées directement avec le vendeur sur WhatsApp.',
  },
  {
    question: 'Les articles thrift sont-ils uniques ?',
    answer: 'Beaucoup de nos pièces sont en stock très limité ou en exemplaire unique. La disponibilité affichée sur le site peut évoluer rapidement.',
  },
  {
    question: 'Comment choisir ma taille ?',
    answer: 'Consultez notre guide des tailles pour les correspondances hauts, bas et accessoires.',
  },
  {
    question: 'Comment vous contacter ?',
    answer: 'Par WhatsApp au +225 01 70 50 59 03, par email à hello@slownvortex.com, ou via le formulaire de la page Contact.',
  },
];

export function FaqPage() {
  const { navigate } = useStore();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <main className="mx-auto max-w-[900px] px-6 py-8 lg:px-10">
      <p className="text-[13px] uppercase tracking-wider text-black/50">
        <button onClick={() => navigate({ name: 'home' })} className="hover:text-black">Accueil</button> / FAQ
      </p>
      <h1 className="mt-2 text-3xl font-extrabold uppercase tracking-tight">Questions fréquentes</h1>
      <p className="mt-3 max-w-2xl text-[14px] leading-6 text-black/55">Tout ce qu'il faut savoir avant de commander. Une autre question ? Écrivez-nous.</p>

      <div className="mt-10 divide-y divide-black/10 border-t border-black/10">
        {FAQS.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={faq.question}>
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
                aria-expanded={isOpen}
              >
                <span className="text-[14px] font-bold uppercase tracking-wide">{faq.question}</span>
                <ChevronDown size={18} className={`shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen && <p className="pb-5 text-[14px] leading-6 text-black/65">{faq.answer}</p>}
            </div>
          );
        })}
      </div>
    </main>
  );
}
