interface Props {
  loading: boolean;
  success: boolean;
  message: string;
  hash?: string;
}

export default function TransactionStatus({
  loading,
  success,
  message,
  hash,
}: Props) {
  return (
    <div className="rounded-xl border p-6">
      <h3 className="font-semibold">
        Transaction Status
      </h3>

      {loading && (
        <p className="mt-4 text-blue-500">
          Sending transaction...
        </p>
      )}

      {!loading && message && (
        <>
          <p
            className={`mt-4 ${
              success ? "text-green-500" : "text-red-500"
            }`}
          >
            {message}
          </p>

          {hash && (
            <p className="mt-3 break-all text-xs">
              {hash}
            </p>
          )}
        </>
      )}
    </div>
  );
}