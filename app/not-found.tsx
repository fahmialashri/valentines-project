export default function NotFound() {
  return (
    <main className="min-h-dvh grid place-items-center p-6">
      <div className="max-w-md text-center space-y-3">
        <p className="text-5xl font-semibold">404</p>
        <p className="text-lg text-neutral-300">
          Wrong passenger. This paper plane is not for you.
        </p>
        <p className="text-sm text-neutral-500">
          (Hint: Click <span className="text-neutral-200">Yes</span> next time.)
        </p>
      </div>
    </main>
  );
}
