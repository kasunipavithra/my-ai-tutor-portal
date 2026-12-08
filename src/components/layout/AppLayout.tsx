import type { ReactNode } from 'react';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';

type AppLayoutProps = {
  userName: string;
  children: ReactNode;
};

export function AppLayout({ userName, children }: AppLayoutProps) {
  return (
    <div className="grid min-h-svh grid-cols-[220px_1fr] grid-rows-[auto_1fr] bg-muted/40">
      <Header userName={userName} />
      <Sidebar />
      <main className="flex flex-col gap-4 p-6">{children}</main>
    </div>
  );
}
