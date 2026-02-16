import { AppShell } from '@/components/app-shell';
import { requireUser } from '@/lib/auth';
import { getProjectDeckForCustomer } from '@/lib/project';

interface ProjectPageProps {
  params: {
    id: string;
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const user = await requireUser();
  const { project, deck } = await getProjectDeckForCustomer(user.customerId, params.id);

  return (
    <AppShell title={project.name} isAdmin={user.isAdmin}>
      <article className="space-y-8">
        <header className="rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="text-2xl font-semibold">{deck.title}</h2>
          <p className="mt-2 text-sm text-slate-600">
            {deck.client} · {new Date(deck.date).toLocaleDateString()}
          </p>
        </header>

        {deck.sections.map((section) => (
          <section key={section.id} className="space-y-4 rounded-lg border border-slate-200 bg-white p-6">
            <h3 className="text-xl font-semibold">{section.title}</h3>

            {section.blocks.map((block, idx) => {
              if (block.type === 'heading') {
                return (
                  <div key={idx} className="border-l-4 border-slate-900 pl-4">
                    <h4 className="text-2xl font-semibold">{block.title}</h4>
                    {block.subtitle ? <p className="mt-1 text-slate-600">{block.subtitle}</p> : null}
                  </div>
                );
              }

              if (block.type === 'bullets') {
                return (
                  <div key={idx}>
                    <h4 className="text-lg font-semibold">{block.title}</h4>
                    <ul className="mt-2 list-inside list-disc space-y-1 text-slate-700">
                      {block.items.map((item, itemIdx) => (
                        <li key={itemIdx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                );
              }

              if (block.type === 'callout') {
                return (
                  <div
                    key={idx}
                    className={`rounded-md border p-4 ${
                      block.variant === 'insight'
                        ? 'border-blue-200 bg-blue-50 text-blue-900'
                        : 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    }`}
                  >
                    <p className="text-xs uppercase tracking-wide">{block.variant}</p>
                    <p className="mt-1">{block.text}</p>
                  </div>
                );
              }

              return (
                <div key={idx}>
                  <h4 className="text-lg font-semibold">{block.title}</h4>
                  <div className="mt-2 overflow-x-auto">
                    <table className="min-w-full border border-slate-200 text-sm">
                      <thead className="bg-slate-100">
                        <tr>
                          {block.headers.map((header, headerIdx) => (
                            <th key={headerIdx} className="border border-slate-200 px-3 py-2 text-left font-medium">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {block.rows.map((row, rowIdx) => (
                          <tr key={rowIdx}>
                            {row.map((cell, cellIdx) => (
                              <td key={cellIdx} className="border border-slate-200 px-3 py-2">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}
          </section>
        ))}
      </article>
    </AppShell>
  );
}
