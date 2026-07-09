export function shortenAddress(address: string) {
  return `${address.slice(0, 6)}...${address.slice(-6)}`;
}

export function formatBalance(balance: string) {
  return Number(balance).toFixed(2);
}