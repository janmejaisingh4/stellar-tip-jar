interface WalletProps {
  connected: boolean;
  address?: string;
  onConnect: () => void;
  onDisconnect: () => void;
}

export default function WalletConnect({
  connected,
  address,
  onConnect,
  onDisconnect,
}: WalletProps) {
  return (
    <div className="rounded-xl border p-6">
      <h3 className="font-semibold text-lg">
        Wallet
      </h3>

      {connected ? (
        <>
          <p className="mt-3 break-all text-sm">
            {address}
          </p>

          <button
            onClick={onDisconnect}
            className="mt-5 rounded bg-red-600 px-5 py-2 text-white"
          >
            Disconnect
          </button>
        </>
      ) : (
        <button
          onClick={onConnect}
          className="mt-5 rounded bg-blue-600 px-5 py-2 text-white"
        >
          Connect Wallet
        </button>
      )}
    </div>
  );
}