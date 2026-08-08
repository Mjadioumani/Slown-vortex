import { MessageCircle } from 'lucide-react';
import { useStore, buildWhatsAppLink } from '../store';

export function TrackOrderPage() {
  const { navigate } = useStore();

  const message = "Bonjour SLOWN VORTEX, je souhaite suivre ma commande. Voici mon nom et la date de commande :";

  return (
    <main className="mx-auto max-w-[700px] px-6 py-8 lg:px-10">
      <p className="text-[13px] uppercase tracking-wider text-black/50">
        <button onClick={() => navigate({ name: 'home' })} className="hover:text-black">Accueil</button> / Suivre ma commande
      </p>
      <h1 className="mt-2 text-3xl font-extrabold uppercase tracking-tight">Suivre ma commande</h1>
      <p className="mt-3 text-[14px] leading-6 text-black/55">
        Chez SLOWN VORTEX, chaque commande est finalisée et suivie directement sur WhatsApp — nous n'avons pas encore de suivi de commande en ligne.
      </p>

      <div className="mt-10 border border-black/10 p-8">
        <div className="flex h-12 w-12 items-center justify-center bg-black text-white"><MessageCircle size={22} /></div>
        <h2 className="mt-5 text-sm font-bold uppercase tracking-wider">Demander le statut de ma commande</h2>
        <p className="mt-2 text-[14px] leading-6 text-black/65">Envoyez-nous votre nom et la date approximative de votre commande, on vous répond avec le statut sous 24h.</p>
        <a
          href={buildWhatsAppLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 bg-black px-6 py-3.5 text-[13px] font-bold uppercase tracking-wider text-white transition hover:bg-neutral-700"
        >
          Écrire sur WhatsApp
        </a>
      </div>

      <p className="mt-6 text-[14px] leading-6 text-black/55">
        Vous pouvez aussi nous joindre par email à hello@slownvortex.com ou via le <button onClick={() => navigate({ name: 'contact' })} className="font-medium underline hover:text-black">formulaire de contact</button>.
      </p>
    </main>
  );
}
