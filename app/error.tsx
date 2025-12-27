"use client";

export default function Error({
                                error,
                                reset,
                              }: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="p-10">
      <h2>Algo salió mal</h2>
      <p>{error.message}</p>

      <button onClick={() => reset()}>
        Reintentar
      </button>
    </div>
  );
}
