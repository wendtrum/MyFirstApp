import Link from 'next/link';

interface AppShellProps {
  title: string;
  isAdmin: boolean;
  children: React.ReactNode;
}

export function AppShell({ title, isAdmin, children }: AppShellProps) {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-10">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white p-4">
        <div>
          <h1 className="text-xl font-semibold">{title}</h1>
        </div>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/projects">Projects</Link>
          {isAdmin ? <Link href="/admin">Admin</Link> : null}
          <form action="/api/logout" method="post">
            <button type="submit" className="rounded bg-slate-900 px-3 py-1.5 text-white hover:bg-slate-800">
              Logout
            </button>
          </form>
        </nav>
      </header>
      {children}
    </main>
  );
}
