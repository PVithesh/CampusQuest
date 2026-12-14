import type { UserRole } from '../../components/Navbar';
import RetroCard from '../../components/RetroCard';

interface ProfilePageProps {
  role: UserRole;
}

export default function ProfilePage({ role }: ProfilePageProps) {
  return (
    <section className="space-y-5">
      <RetroCard
        badge="/profile"
        variant="xp"
        headerRight={<span className="cq-pixel-badge bg-cq-xp text-white">120 XP</span>}
      >
        <h2 className="font-pixel text-base leading-relaxed text-cq-text sm:text-xl">
          Explorer Profile
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-cq-secondary sm:text-base">
          Track earned XP, discovered campus pins, and saved food spots.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-2 border-2 border-cq-border bg-cq-surface px-3 py-1.5 text-xs font-medium text-cq-text">
            <span>Active Role:</span>
            <span className="font-pixel text-[10px] uppercase text-cq-primary">{role}</span>
          </div>
          <div className="inline-flex items-center gap-2 border-2 border-cq-border bg-cq-surface px-3 py-1.5 font-mono text-xs font-semibold text-cq-text">
            <span>Rank:</span>
            <span>LVL 02 Jhalwa Scout</span>
          </div>
        </div>
      </RetroCard>
    </section>
  );
}
