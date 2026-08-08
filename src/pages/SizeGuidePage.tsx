import { useStore } from '../store';

const TOPS = [
  { size: 'XS', chest: '86 - 91', length: '66' },
  { size: 'S', chest: '92 - 97', length: '68' },
  { size: 'M', chest: '98 - 103', length: '70' },
  { size: 'L', chest: '104 - 109', length: '72' },
  { size: 'XL', chest: '110 - 116', length: '74' },
  { size: 'XXL', chest: '117 - 124', length: '76' },
];

const BOTTOMS = [
  { size: '28', waist: '71 - 74', hip: '92 - 95' },
  { size: '30', waist: '76 - 79', hip: '97 - 100' },
  { size: '32', waist: '81 - 84', hip: '102 - 105' },
  { size: '34', waist: '86 - 89', hip: '107 - 110' },
  { size: '36', waist: '91 - 94', hip: '112 - 115' },
];

export function SizeGuidePage() {
  const { navigate } = useStore();

  return (
    <main className="mx-auto max-w-[900px] px-6 py-8 lg:px-10">
      <p className="text-[13px] uppercase tracking-wider text-black/50">
        <button onClick={() => navigate({ name: 'home' })} className="hover:text-black">Accueil</button> / Guide des tailles
      </p>
      <h1 className="mt-2 text-3xl font-extrabold uppercase tracking-tight">Guide des tailles</h1>
      <p className="mt-3 max-w-2xl text-[14px] leading-6 text-black/55">Toutes les mesures sont en centimètres. Nos pièces étant vintage, les coupes peuvent légèrement varier d'un article à l'autre — n'hésitez pas à nous demander les mesures exactes d'une pièce avant de commander.</p>

      <div className="mt-10">
        <h2 className="text-sm font-bold uppercase tracking-wider">Hauts (hoodies, t-shirts, vestes)</h2>
        <div className="mt-3 overflow-x-auto border border-black/10">
          <table className="w-full min-w-[420px] text-left text-[14px]">
            <thead>
              <tr className="border-b border-black/10 bg-[#f7f7f7]">
                <th className="px-4 py-3 font-bold uppercase tracking-wide">Taille</th>
                <th className="px-4 py-3 font-bold uppercase tracking-wide">Tour de poitrine (cm)</th>
                <th className="px-4 py-3 font-bold uppercase tracking-wide">Longueur (cm)</th>
              </tr>
            </thead>
            <tbody>
              {TOPS.map((row) => (
                <tr key={row.size} className="border-b border-black/10 last:border-0">
                  <td className="px-4 py-3 font-medium">{row.size}</td>
                  <td className="px-4 py-3 text-black/65">{row.chest}</td>
                  <td className="px-4 py-3 text-black/65">{row.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-sm font-bold uppercase tracking-wider">Bas (pantalons, cargos)</h2>
        <div className="mt-3 overflow-x-auto border border-black/10">
          <table className="w-full min-w-[420px] text-left text-[14px]">
            <thead>
              <tr className="border-b border-black/10 bg-[#f7f7f7]">
                <th className="px-4 py-3 font-bold uppercase tracking-wide">Taille</th>
                <th className="px-4 py-3 font-bold uppercase tracking-wide">Tour de taille (cm)</th>
                <th className="px-4 py-3 font-bold uppercase tracking-wide">Tour de hanches (cm)</th>
              </tr>
            </thead>
            <tbody>
              {BOTTOMS.map((row) => (
                <tr key={row.size} className="border-b border-black/10 last:border-0">
                  <td className="px-4 py-3 font-medium">{row.size}</td>
                  <td className="px-4 py-3 text-black/65">{row.waist}</td>
                  <td className="px-4 py-3 text-black/65">{row.hip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-10 border-t border-black/10 pt-8">
        <h2 className="text-sm font-bold uppercase tracking-wider">Un doute sur votre taille ?</h2>
        <p className="mt-3 text-[14px] leading-6 text-black/65">Écrivez-nous sur WhatsApp au +225 01 70 50 59 03 avec vos mesures : on vous conseille avant que vous commandiez.</p>
      </div>
    </main>
  );
}
