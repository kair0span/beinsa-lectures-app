import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/dashboard")({
  component: DashboardPage,
});

function DashboardPage() {
  const { session } = Route.useRouteContext();
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        Signed in as{" "}
        <span className="font-medium text-zinc-900 dark:text-zinc-100">
          {session.user.email}
        </span>
        .
      </p>

      <div className="mt-8 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
        <div className="text-xs uppercase tracking-wider text-zinc-500">
          Session
        </div>
        <pre className="mt-2 text-xs overflow-x-auto text-zinc-700 dark:text-zinc-300">
          {JSON.stringify(session, null, 2)}
        </pre>
      </div>
    </div>
  );
}