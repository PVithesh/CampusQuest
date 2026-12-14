import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';

export default function ExplorePage() {
  return (
    <section className="space-y-5">
      <RetroCard
        badge="/explore"
        headerRight={<span className="cq-pixel-badge bg-cq-xp-bg text-cq-xp-fg">+50 XP QUEST</span>}
      >
        <h2 className="font-pixel text-base leading-relaxed text-cq-text sm:text-xl">
          Explore Jhalwa &amp; IIITA
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-cq-secondary sm:text-base">
          Discover campus quests, hidden study corners, and verified local guides across IIIT
          Allahabad and Jhalwa.
        </p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <RetroButton variant="primary" size="sm">
            Start Quest
          </RetroButton>
          <RetroButton variant="warning" size="sm">
            Daily Bounty
          </RetroButton>
        </div>
      </RetroCard>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            title: 'Campus Landmarks',
            tag: 'ZONES',
            desc: 'CC3, Central Library, SAC, and academic blocks.',
          },
          {
            title: 'Active Quests',
            tag: 'XP',
            desc: 'Weekly scavenger challenges for freshers & seniors.',
          },
          {
            title: 'Student Tips',
            tag: 'GUIDE',
            desc: 'Shortcut routes, Wi-Fi zones, and hostel essentials.',
          },
        ].map((card) => (
          <RetroCard key={card.title} title={card.tag} variant="elevated">
            <h3 className="font-pixel text-xs leading-snug text-cq-text">{card.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-cq-secondary">{card.desc}</p>
          </RetroCard>
        ))}
      </div>
    </section>
  );
}
