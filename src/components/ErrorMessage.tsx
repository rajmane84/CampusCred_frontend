export default function ErrorMessage({ error }: { error: unknown }) {
  if (!error) return null;

  return (
    <div className="p-4 rounded-md bg-red-100 border border-red-500 text-red-600">
      <p className="text-sm font-medium text-center">{error instanceof Error ? error.message : "Signup failed"}</p>
    </div>
  );
}

// Use it in your component
//   {isError && <ErrorMessage error={error} />}