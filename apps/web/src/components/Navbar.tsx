export type TabId = 'explore' | 'map' | 'eats' | 'profile' | 'admin';
export type UserRole = 'student' | 'moderator';
export type ThemeMode = 'day' | 'night';

export interface NavItem {
  id: TabId;
  label: string;
  path: `/${TabId}`;
  moderatorOnly?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'explore', label: 'Explore', path: '/explore' },
  { id: 'map', label: 'Map', path: '/map' },
  { id: 'eats', label: 'Eats', path: '/eats' },
  { id: 'profile', label: 'Profile', path: '/profile' },
  { id: 'admin', label: 'Admin', path: '/admin', moderatorOnly: true },
];

interface NavbarProps {
  appName: string;
  activeTab: TabId;
  role: UserRole;
  theme: ThemeMode;
  onNavigate: (path: `/${TabId}`) => void;
  onRoleChange: (role: UserRole) => void;
  onToggleTheme: () => void;
}

function TabIcon({ id }: { id: TabId }) {
  const cls = 'h-4 w-4 shrink-0';
  switch (id) {
    case 'explore':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          className={cls}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" />
        </svg>
      );
    case 'map':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          className={cls}
          aria-hidden="true"
        >
          <path d="M12 21s-6-5.6-6-10a6 6 0 1 1 12 0c0 4.4-6 10-6 10Z" />
          <circle cx="12" cy="11" r="2.2" />
        </svg>
      );
    case 'eats':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          className={cls}
          aria-hidden="true"
        >
          <path d="M4 3v7a4 4 0 0 0 4 4v7" />
          <path d="M8 3v7" />
          <path d="M16 3v18" />
          <path d="M20 3v6a4 4 0 0 1-4 4" />
        </svg>
      );
    case 'profile':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          className={cls}
          aria-hidden="true"
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M5 20a7 7 0 0 1 14 0" />
        </svg>
      );
    case 'admin':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          className={cls}
          aria-hidden="true"
        >
          <path d="M12 3 5 6v6c0 5 3.2 8.4 7 9 3.8-.6 7-4 7-9V6l-7-3Z" />
          <path d="m9.5 12 1.8 1.8 3.5-3.8" />
        </svg>
      );
  }
}

export default function Navbar({
  appName,
  activeTab,
  role,
  theme,
  onNavigate,
  onRoleChange,
  onToggleTheme,
}: NavbarProps) {
  const visibleItems = NAV_ITEMS.filter((item) => !item.moderatorOnly || role === 'moderator');

  return (
    <>
      <header className="sticky top-0 z-30 border-b-4 border-cq-border bg-cq-surface">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
          <a
            href="/explore"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/explore');
            }}
            className="flex min-w-0 items-center gap-2 text-cq-text no-underline hover:no-underline"
          >
            <span className="font-pixel flex h-8 w-8 shrink-0 items-center justify-center border-2 border-cq-border bg-cq-xp text-[10px] text-white">
              CQ
            </span>
            <h1 className="font-pixel truncate text-[10px] leading-snug sm:text-xs">{appName}</h1>
          </a>

          <nav aria-label="Primary navigation" className="cq-desktop-nav items-center gap-1.5">
            {visibleItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <a
                  key={item.id}
                  href={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                  className={`font-pixel inline-flex items-center gap-1.5 border-2 px-2.5 py-1.5 text-[10px] no-underline transition-colors hover:no-underline ${
                    isActive
                      ? 'border-cq-border bg-cq-primary text-cq-primary-fg'
                      : 'border-transparent text-cq-secondary hover:border-cq-border-subtle hover:bg-cq-elevated hover:text-cq-text'
                  }`}
                >
                  <TabIcon id={item.id} />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'day' ? 'night' : 'day'} theme`}
              className="font-pixel border-2 border-cq-border bg-cq-elevated px-2 py-1.5 text-[9px] text-cq-text transition-colors hover:bg-cq-xp hover:text-white sm:text-[10px]"
            >
              {theme === 'day' ? 'NIGHT' : 'DAY'}
            </button>

            <div
              className="flex shrink-0 items-center border-2 border-cq-border bg-cq-muted-surface p-0.5"
              role="group"
              aria-label="Active role preview"
            >
              <button
                type="button"
                onClick={() => onRoleChange('student')}
                className={`font-pixel px-1.5 py-1 text-[8px] transition-colors sm:px-2 sm:text-[9px] ${
                  role === 'student'
                    ? 'bg-cq-surface text-cq-text'
                    : 'text-cq-muted hover:text-cq-text'
                }`}
              >
                Stu
              </button>
              <button
                type="button"
                onClick={() => onRoleChange('moderator')}
                className={`font-pixel px-1.5 py-1 text-[8px] transition-colors sm:px-2 sm:text-[9px] ${
                  role === 'moderator'
                    ? 'bg-cq-primary text-cq-primary-fg'
                    : 'text-cq-muted hover:text-cq-text'
                }`}
              >
                Mod
              </button>
            </div>
          </div>
        </div>
      </header>

      <nav
        aria-label="Mobile navigation"
        className="cq-mobile-nav fixed inset-x-0 bottom-0 z-30 border-t-4 border-cq-border bg-cq-surface"
      >
        <div
          className={`mx-auto grid max-w-md ${
            visibleItems.length === 5 ? 'grid-cols-5' : 'grid-cols-4'
          }`}
        >
          {visibleItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <a
                key={item.id}
                href={item.path}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.path);
                }}
                className={`font-pixel flex min-w-0 flex-col items-center justify-center gap-1 px-1 py-2 text-[8px] no-underline transition-colors hover:no-underline ${
                  isActive ? 'bg-cq-elevated text-cq-primary' : 'text-cq-muted hover:text-cq-text'
                }`}
              >
                <TabIcon id={item.id} />
                <span className="truncate">{item.label}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
