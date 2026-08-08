import { useStore } from '../store';

type Section = { heading: string; body: string | string[] };

export function SimplePage({ breadcrumb, title, intro, sections }: { breadcrumb: string; title: string; intro?: string; sections: Section[] }) {
  const { navigate } = useStore();

  return (
    <main className="mx-auto max-w-[900px] px-6 py-8 lg:px-10">
      <p className="text-[13px] uppercase tracking-wider text-black/50">
        <button onClick={() => navigate({ name: 'home' })} className="hover:text-black">Accueil</button> / {breadcrumb}
      </p>
      <h1 className="mt-2 text-3xl font-extrabold uppercase tracking-tight">{title}</h1>
      {intro && <p className="mt-3 max-w-2xl text-[14px] leading-6 text-black/55">{intro}</p>}

      <div className="mt-10 space-y-8 border-t border-black/10 pt-8">
        {sections.map((section) => (
          <div key={section.heading}>
            <h2 className="text-sm font-bold uppercase tracking-wider">{section.heading}</h2>
            {Array.isArray(section.body) ? (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[14px] leading-6 text-black/65">
                {section.body.map((line) => <li key={line}>{line}</li>)}
              </ul>
            ) : (
              <p className="mt-3 text-[14px] leading-6 text-black/65">{section.body}</p>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
