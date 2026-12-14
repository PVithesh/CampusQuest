import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';

export default function EatsPage() {
  const spots = [
    {
      name: 'Night Canteen',
      status: 'OPEN',
      variant: 'open' as const,
      tag: 'Open Late • On Campus',
      desc: 'Hot maggi, kulhad chai, and parathas for late-night lab sessions.',
    },
    {
      name: 'Jhalwa Food Lane',
      status: 'POPULAR',
      variant: 'xp' as const,
      tag: 'Budget Picks • 5 min walk',
      desc: 'Student-rated samosas, cold coffee, and pocket-friendly thalis.',
    },
  ];

  return (
    <section className="space-y-5">
      <RetroCard
        badge="/eats"
        headerRight={<span className="cq-pixel-badge bg-cq-open-bg text-cq-open-fg">IST LIVE</span>}
      >
        <h2 className="font-pixel text-base leading-relaxed text-cq-text sm:text-xl">
          Campus &amp; Jhalwa Eats
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-cq-secondary sm:text-base">
          Canteens, late-night maggi points, and budget-friendly spots rated by students.
        </p>
      </RetroCard>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {spots.map((spot) => (
          <RetroCard key={spot.name} badge={spot.status} variant={spot.variant}>
            <h3 className="font-pixel text-xs leading-snug text-cq-text">{spot.name}</h3>
            <p className="mt-1.5 font-mono text-xs font-semibold text-cq-muted">{spot.tag}</p>
            <p className="mt-2 text-sm leading-relaxed text-cq-secondary">{spot.desc}</p>
            <div className="mt-4">
              <RetroButton variant="default" size="sm">
                View Menu
              </RetroButton>
            </div>
          </RetroCard>
        ))}
      </div>
    </section>
  );
}
