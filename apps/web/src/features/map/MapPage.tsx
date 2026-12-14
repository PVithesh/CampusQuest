import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';

export default function MapPage() {
  return (
    <section className="space-y-5">
      <RetroCard
        badge="/map"
        variant="open"
        headerRight={
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="cq-pixel-badge bg-cq-open text-white">OPEN</span>
            <span className="cq-pixel-badge bg-cq-closed text-white">CLOSED</span>
          </div>
        }
      >
        <h2 className="font-pixel text-base leading-relaxed text-cq-text sm:text-xl">
          Interactive Campus Map
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-cq-secondary sm:text-base">
          Pin-drop navigation for IIIT Allahabad hostels, gates, ATMs, and Jhalwa spots.
        </p>
      </RetroCard>

      <RetroCard title="JHALWA RADAR" variant="elevated">
        <div className="flex min-h-48 flex-col items-center justify-center border-2 border-dashed border-cq-border-subtle bg-cq-muted-surface p-5 text-center">
          <p className="font-pixel text-xs leading-relaxed text-cq-text">Map Canvas Ready</p>
          <p className="mt-2 max-w-md text-sm text-cq-secondary">
            Week 2 map pins, walking routes, and live open/closed layer filters will mount here.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <RetroButton variant="success" size="sm">
              Open Spots
            </RetroButton>
            <RetroButton variant="default" size="sm">
              All Pins
            </RetroButton>
          </div>
        </div>
      </RetroCard>
    </section>
  );
}
