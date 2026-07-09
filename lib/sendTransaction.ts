import { signTransaction } from "@stellar/freighter-api";

import { server } from "./stellar";

export async function sendTransaction(transaction: any) {
  const signed = await signTransaction(
    transaction.toXDR(),
    {
      networkPassphrase: "Test SDF Network ; September 2015",
    }
  );

  return await server.submitTransaction(signed);
}