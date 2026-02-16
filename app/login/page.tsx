import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';

interface LoginPageProps {
  searchParams: {
    error?: string;
  };
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const user = await getCurrentUser();
  if (user) {
    redirect('/projects');
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md items-center px-6">
      <div className="w-full rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold">Client Portal Login</h1>
        <p className="mt-2 text-sm text-slate-600">Sign in with your email and password.</p>

        {searchParams.error ? (
          <p className="mt-4 rounded border border-red-200 bg-red-50 p-2 text-sm text-red-700">
            Invalid credentials. Please try again.
          </p>
        ) : null}

        <form action="/api/login" method="post" className="mt-6 space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="w-full rounded-md border border-slate-300 px-3 py-2"
              autoComplete="email"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="w-full rounded-md border border-slate-300 px-3 py-2"
              autoComplete="current-password"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-md bg-slate-900 px-4 py-2 font-medium text-white hover:bg-slate-800"
          >
            Sign In
          </button>
        </form>

        <p className="mt-6 text-xs text-slate-500">
          Admins can manage content from <Link href="/admin">/admin</Link>.
        </p>
      </div>
    </main>
  );
}
