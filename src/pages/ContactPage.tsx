import { useState } from 'react';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <main className="mx-auto max-w-[1440px] px-6 py-8 lg:px-10">
      <div className="mb-8">
        <p className="text-[13px] uppercase tracking-wider text-black/50">Accueil / Contact</p>
        <h1 className="mt-2 text-3xl font-extrabold uppercase tracking-tight">Contactez-nous</h1>
        <p className="mt-2 max-w-md text-[14px] leading-6 text-black/55">Questions, commandes personnalisées, ou juste envie de dire bonjour ? Nous serions ravis de vous lire.</p>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="space-y-6">
            <ContactInfo icon={<MapPin size={20} />} title="Nous visiter" lines={['123 Rue du Thrift', "Cocody, Abidjan, Côte d'Ivoire"]} />
            <ContactInfo icon={<Phone size={20} />} title="Nous appeler" lines={['+225 01 70 50 59 03', 'Lun - Sam, 10h - 19h']} />
            <ContactInfo icon={<Mail size={20} />} title="Nous écrire" lines={['hello@slownvortex.com', 'Réponse sous 24h']} />
          </div>
          <div className="mt-8 h-64 w-full overflow-hidden border border-black/10 bg-[#f0f0f0]">
            <iframe title="SLOWN VORTEX store location" src="https://www.openstreetmap.org/export/embed.html?bbox=-4.0130%2C5.3390%2C-3.9590%2C5.3810&layer=mapnik&marker=5.3599%2C-3.9861" className="h-full w-full grayscale" loading="lazy" />
          </div>
        </div>

        <div className="border border-black/10 p-8">
          <h2 className="text-lg font-bold uppercase">Envoyer un message</h2>
          {submitted ? (
            <div className="mt-8 flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center bg-black text-white"><ArrowRight size={24} /></div>
              <h3 className="mt-5 text-sm font-bold uppercase">Message envoyé !</h3>
              <p className="mt-2 text-[14px] text-black/55">Nous vous répondrons sous 24h.</p>
              <button onClick={() => setSubmitted(false)} className="mt-6 border border-black px-5 py-2 text-[13px] font-bold uppercase">Envoyer un autre</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <Field label="Nom"><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border border-black/20 px-3 py-2.5 text-[14px] outline-none focus:border-black" /></Field>
              <Field label="Email"><input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border border-black/20 px-3 py-2.5 text-[14px] outline-none focus:border-black" /></Field>
              <Field label="Sujet"><input required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="w-full border border-black/20 px-3 py-2.5 text-[14px] outline-none focus:border-black" /></Field>
              <Field label="Message"><textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full resize-none border border-black/20 px-3 py-2.5 text-[14px] outline-none focus:border-black" /></Field>
              <button type="submit" className="w-full bg-black py-3.5 text-[13px] font-bold uppercase tracking-wider text-white transition hover:bg-neutral-700">Envoyer le message</button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}

function ContactInfo({ icon, title, lines }: { icon: React.ReactNode; title: string; lines: string[] }) {
  return (
    <div className="flex gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-black text-white">{icon}</div>
      <div><p className="text-[13px] font-bold uppercase tracking-wider">{title}</p>{lines.map((line) => <p key={line} className="mt-1 text-[14px] text-black/60">{line}</p>)}</div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><label className="mb-1.5 block text-[13px] font-bold uppercase tracking-wider">{label}</label>{children}</div>;
}
