export function AuthCard({ title, text, error, onGoogle, children }) {
  return (
      <div className="w-full max-w-md rounded-2xl bg-surface p-7 text-fg shadow-[0_30px_80px_rgba(0,25,35,0.45)] sm:p-9">
        <h1 className="text-4xl font-light">{title}</h1>
        <p className="mt-2 text-fg/70">{text}</p>

        {error && (
            <div role="alert" className="mt-6 rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300">
              {error}
            </div>
        )}

        <button
            type="button"
            onClick={onGoogle}
            className="mt-7 flex w-full items-center justify-center gap-3 rounded-lg border border-fg/20 py-3 font-medium transition-colors hover:bg-fg/5 cursor-pointer"
        >
          <i className="bi bi-google" />
          Continue with Google
        </button>

        <div className="my-6 flex items-center gap-4 text-sm text-fg/60">
          <div className="h-px flex-1 bg-fg/15" />
          or use your email
          <div className="h-px flex-1 bg-fg/15" />
        </div>

        {children}
      </div>
  );
}

export function FieldError({ error }) {
  if (!error) return null;
  return <p className="mt-2 text-sm text-red-700 dark:text-red-300">{error.message}</p>;
}
