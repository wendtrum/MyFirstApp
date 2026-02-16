import Link from 'next/link';
import { AppShell } from '@/components/app-shell';
import { requireUser } from '@/lib/auth';
import { getProjectsForCustomer } from '@/lib/project';

export default async function ProjectsPage() {
  const user = await requireUser();
  const projects = await getProjectsForCustomer(user.customerId);

  return (
    <AppShell title="Your Projects" isAdmin={user.isAdmin}>
      <section className="space-y-3">
        {projects.length === 0 ? (
          <div className="rounded-lg border border-slate-200 bg-white p-6 text-slate-600">No published projects yet.</div>
        ) : (
          projects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="block rounded-lg border border-slate-200 bg-white p-4 hover:border-blue-300"
            >
              <h2 className="text-lg font-semibold">{project.name}</h2>
              <p className="text-sm text-slate-600">Updated {project.updatedAt.toLocaleDateString()}</p>
            </Link>
          ))
        )}
      </section>
    </AppShell>
  );
}
