import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';

export default function AdminPage() {
  return (
    <section className="space-y-5">
      <RetroCard badge="/admin • Moderator Only" variant="accent">
        <h2 className="font-pixel text-base leading-relaxed text-cq-text sm:text-xl">
          Moderator Console
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-cq-secondary sm:text-base">
          Review community location submissions, verify campus updates, and manage quests.
        </p>
      </RetroCard>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <RetroCard title="QUEUE" variant="elevated">
          <h3 className="font-pixel text-xs leading-snug text-cq-text">Pending Spot Approvals</h3>
          <p className="mt-2 text-sm text-cq-secondary">Moderation queue module mounts here.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <RetroButton variant="success" size="sm">
              Approve
            </RetroButton>
            <RetroButton variant="error" size="sm">
              Reject
            </RetroButton>
          </div>
        </RetroCard>

        <RetroCard title="EVENTS" variant="elevated">
          <h3 className="font-pixel text-xs leading-snug text-cq-text">Quest Management</h3>
          <p className="mt-2 text-sm text-cq-secondary">Create and schedule campus challenges.</p>
          <div className="mt-4">
            <RetroButton variant="primary" size="sm">
              New Quest
            </RetroButton>
          </div>
        </RetroCard>
      </div>
    </section>
  );
}
