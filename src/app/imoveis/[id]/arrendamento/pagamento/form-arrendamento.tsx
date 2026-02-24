"use client";

export function FormArrendamento({ total }: { total: number }) {
  return (
    <form className="mt-8 space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div>
        <label
          htmlFor="cartao"
          className="block text-sm font-medium text-neutral-700"
        >
          Número do cartão
        </label>
        <input
          id="cartao"
          type="text"
          placeholder="1234 5678 9012 3456"
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-neutral-900 placeholder:text-neutral-400"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="validade"
            className="block text-sm font-medium text-neutral-700"
          >
            Validade
          </label>
          <input
            id="validade"
            type="text"
            placeholder="MM/AA"
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-neutral-900 placeholder:text-neutral-400"
          />
        </div>
        <div>
          <label
            htmlFor="cvv"
            className="block text-sm font-medium text-neutral-700"
          >
            CVV
          </label>
          <input
            id="cvv"
            type="text"
            placeholder="123"
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-neutral-900 placeholder:text-neutral-400"
          />
        </div>
      </div>
      <button
        type="submit"
        className="w-full rounded-lg bg-emerald-600 py-3 font-medium text-white transition hover:bg-emerald-700 disabled:opacity-60"
      >
        Pagar {total.toFixed(2)} Kz
      </button>
    </form>
  );
}
