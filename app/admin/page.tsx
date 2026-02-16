import { AppShell } from '@/components/app-shell';
import { AdminForm } from '@/components/admin-form';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import {
  createCustomerAction,
  createUserAction,
  createProjectAction,
  publishDeckAction
} from '@/app/admin/actions';

export default async function AdminPage() {
  const user = await requireAdmin();
  const [customers, projects] = await Promise.all([
    prisma.customer.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.project.findMany({ orderBy: { createdAt: 'desc' }, include: { customer: true } })
  ]);

  return (
    <AppShell title="Admin" isAdmin={user.isAdmin}>
      <div className="grid gap-4 md:grid-cols-2">
        <AdminForm title="Create Customer" action={createCustomerAction}>
          <input
            name="name"
            placeholder="Acme Corp"
            className="w-full rounded border border-slate-300 px-3 py-2 text-sm"
            required
          />
        </AdminForm>

        <AdminForm title="Create User" action={createUserAction}>
          <input name="email" type="email" placeholder="user@acme.com" className="w-full rounded border border-slate-300 px-3 py-2 text-sm" required />
          <input
            name="password"
            type="password"
            placeholder="Password"
            className="w-full rounded border border-slate-300 px-3 py-2 text-sm"
            required
          />
          <select name="customerId" className="w-full rounded border border-slate-300 px-3 py-2 text-sm" required>
            <option value="">Select customer</option>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name}
              </option>
            ))}
          </select>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="isAdmin" />
            Is admin
          </label>
        </AdminForm>

        <AdminForm title="Create Project" action={createProjectAction}>
          <input
            name="name"
            placeholder="Q4 Strategy"
            className="w-full rounded border border-slate-300 px-3 py-2 text-sm"
            required
          />
          <select name="customerId" className="w-full rounded border border-slate-300 px-3 py-2 text-sm" required>
            <option value="">Select customer</option>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name}
              </option>
            ))}
          </select>
        </AdminForm>

        <AdminForm title="Paste Deck JSON + Publish" action={publishDeckAction}>
          <select name="projectId" className="w-full rounded border border-slate-300 px-3 py-2 text-sm" required>
            <option value="">Select project</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name} ({project.customer.name})
              </option>
            ))}
          </select>
          <textarea
            name="deckJson"
            rows={10}
            className="w-full rounded border border-slate-300 px-3 py-2 font-mono text-xs"
            placeholder='{"title":"..."}'
            required
          />
        </AdminForm>
      </div>
    </AppShell>
  );
}
