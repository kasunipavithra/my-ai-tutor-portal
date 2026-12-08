import { Bot, BookOpen, ClipboardCheck, House, RotateCw, User, type LucideIcon } from 'lucide-react';

type NavItem = {
  label: string;
  icon: LucideIcon;
};

// Becomes NavLinks with a `to` path once routing is added (M3).
const navItems: NavItem[] = [
  { label: 'Dashboard', icon: House },
  { label: 'Courses', icon: BookOpen },
  { label: 'Assessments', icon: ClipboardCheck },
  { label: 'Revision', icon: RotateCw },
  { label: 'AI Tutor', icon: Bot },
  { label: 'Profile', icon: User },
];

export function Sidebar() {
  return (
    <nav aria-label="Main" className="border-r bg-background p-3">
      <ul className="space-y-1">
        {navItems.map(({ label, icon: Icon }) => (
          <li key={label}>
            <button
              type="button"
              className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
