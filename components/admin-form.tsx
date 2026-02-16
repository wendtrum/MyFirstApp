'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { AdminActionState } from '@/app/admin/actions';

const initialState: AdminActionState = { status: 'idle' };

function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50"
    >
      {pending ? 'Saving...' : children}
    </button>
  );
}

export function AdminForm({
  title,
  action,
  children
}: {
  title: string;
  action: (state: AdminActionState, formData: FormData) => Promise<AdminActionState>;
  children: React.ReactNode;
}) {
  const [state, formAction] = useFormState(action, initialState);

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4">
      <h2 className="text-lg font-semibold">{title}</h2>
      <form action={formAction} className="mt-4 space-y-3">
        {children}
        <SubmitButton>Submit</SubmitButton>
      </form>
      {state.status !== 'idle' ? (
        <p
          className={`mt-3 text-sm ${
            state.status === 'success' ? 'text-emerald-700' : 'text-red-700'
          }`}
        >
          {state.message}
        </p>
      ) : null}
    </section>
  );
}
