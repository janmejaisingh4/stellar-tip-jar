interface Props {
  balance: string;
}

export default function BalanceCard({ balance }: Props) {
  return (
    <div className="rounded-xl border p-6">
      <h3 className="text-lg font-semibold">
        Wallet Balance
      </h3>

      <p className="mt-4 text-4xl font-bold">
        {balance} XLM
      </p>
    </div>
  );
}