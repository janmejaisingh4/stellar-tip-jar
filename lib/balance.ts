import { server } from "./stellar";

export async function fetchXlmBalance(publicKey: string): Promise<string> {
  const account = await server.loadAccount(publicKey);

  const nativeBalance = account.balances.find(
    (balance) => balance.asset_type === "native"
  );

  return nativeBalance?.balance ?? "0";
}