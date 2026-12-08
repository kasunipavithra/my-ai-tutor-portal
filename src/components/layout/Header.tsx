import { GraduationCap } from 'lucide-react';

type HeaderProps = {
  userName: string;
};

export function Header({ userName }: HeaderProps) {
  return (
    <header className="col-span-2 flex h-16 items-center justify-between border-b bg-background px-6">
      <span className="flex items-center gap-2 text-lg font-semibold text-foreground">
        <GraduationCap className="size-6 text-primary" aria-hidden="true" />
        My AI Tutor
      </span>

      <div className="flex items-center gap-3">
        <span className="text-sm text-muted-foreground">{userName}</span>
        <div
          aria-hidden="true"
          className="grid size-9 place-items-center rounded-full bg-primary font-semibold text-primary-foreground"
        >
          {userName.charAt(0)}
        </div>
      </div>
    </header>
  );
}
