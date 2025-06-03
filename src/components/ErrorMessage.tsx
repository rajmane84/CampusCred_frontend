export default function ErrorMessage({ error }: { error: unknown }) {
    if (!error) return null;
    
    return (
      <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4">
        <p>Error: {error instanceof Error ? error.message : "Signup failed"}</p>
      </div>
    );
  }
  
// Use it in your component
//   {isError && <ErrorMessage error={error} />}