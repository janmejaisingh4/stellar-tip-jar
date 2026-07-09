import {
  Asset,
  BASE_FEE,
  Networks,
  Operation,
  TransactionBuilder,
} from "@stellar/stellar-sdk";
import { signTransaction } from "@stellar/freighter-api";
import { server } from "./stellar";

export async function sendXlmPayment({
  sender,
  receiver,
  amount,
}: {
  sender: string;
  receiver: string;
  amount: string;
}) {
  if (!sender || !receiver || !amount) {
    throw new Error("Missing sender, receiver, or amount.");
  }

  const sourceAccount = await server.loadAccount(sender);

  const transaction = new TransactionBuilder(sourceAccount, {
    fee: BASE_FEE,
    networkPassphrase: Networks.TESTNET,
  })
    .addOperation(
      Operation.payment({
        destination: receiver,
        asset: Asset.native(),
        amount,
      })
    )
    .setTimeout(60)
    .build();

  const signed = await signTransaction(transaction.toXDR(), {
    networkPassphrase: Networks.TESTNET,
    address: sender,
  });

  const signedTx = TransactionBuilder.fromXDR(
    signed.signedTxXdr,
    Networks.TESTNET
  );

  return await server.submitTransaction(signedTx);
}