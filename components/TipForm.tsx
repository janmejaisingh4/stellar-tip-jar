"use client";

import { useState } from "react";

interface Props {
  onSend: (amount: string) => Promise<void>;
}

export default function TipForm({ onSend }: Props) {
  const [amount, setAmount] = useState("");

  return (
    <div className="rounded-xl border p-6">
      <h3 className="text-lg font-semibold">
        Send Tip
      </h3>

      <input
        type="number"
        placeholder="1 XLM"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="mt-4 w-full rounded border p-3"
      />

      <button
        onClick={() => onSend(amount)}
        className="mt-5 w-full rounded bg-green-600 py-3 text-white"
      >
        Send XLM
      </button>
    </div>
  );
}