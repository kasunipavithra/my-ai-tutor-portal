import { NavLink } from 'react-router';
import { BookOpen, House, User } from 'lucide-react';

const linkClass =
  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary';
const activeLinkClass = 'flex items-center gap-3 rounded-lg px-3 py-2 text-sm bg-primary/10 font-medium text-primary';

export function Sidebar() {
  return (
    <nav aria-label="Main" className="border-r bg-background p-3">
      <ul className="space-y-1">
        <li>
          {/* NavLink is a Link that knows when its page is the current one (isActive) */}
          <NavLink to="/" end className={({ isActive }) => (isActive ? activeLinkClass : linkClass)}>
            <House className="size-4" aria-hidden="true" />
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink to="/courses" className={({ isActive }) => (isActive ? activeLinkClass : linkClass)}>
            <BookOpen className="size-4" aria-hidden="true" />
            Courses
          </NavLink>
        </li>
        <li>
          <NavLink to="/profile" className={({ isActive }) => (isActive ? activeLinkClass : linkClass)}>
            <User className="size-4" aria-hidden="true" />
            Profile
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
