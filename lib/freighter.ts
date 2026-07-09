import {
  isConnected,
  isAllowed,
  setAllowed,
  getAddress,
} from "@stellar/freighter-api";

export async function connectFreighterWallet(): Promise<string> {
  const connected = await isConnected();

  if (!connected.isConnected) {
    throw new Error("Freighter extension is not installed or not unlocked.");
  }

  const allowed = await isAllowed();

  if (!allowed.isAllowed) {
    await setAllowed();
  }

  const addressResult = await getAddress();

  if (!addressResult.address) {
    throw new Error("Freighter did not return wallet address.");
  }

  return addressResult.address;
}