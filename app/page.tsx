"use client";

import { useState } from "react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import WalletConnect from "@/components/WalletConnect";
import BalanceCard from "@/components/BalanceCard";
import QRCodeCard from "@/components/QRCodeCard";
import TipForm from "@/components/TipForm";
import TransactionStatus from "@/components/TransactionStatus";
import { DONATION_ADDRESS } from "@/lib/constants";
import { sendXlmPayment } from "@/lib/transaction";

export default function HomePage() {
  const [connected, setConnected] = useState(false);

  const [address, setAddress] = useState(
    DONATION_ADDRESS
  );

  const [balance, setBalance] = useState("0.00");

  const [loading, setLoading] = useState(false);

  const [success, setSuccess] = useState(false);

  const [message, setMessage] = useState("");

  const [hash, setHash] = useState("");

  async function connectWallet() {
    // Replace with Freighter logic
    setConnected(true);
    setBalance("10000");
  }

  function disconnectWallet() {
    setConnected(false);
    setBalance("0.00");
    setMessage("");
    setHash("");
  }

  async function sendTip(amount: string) {
    setLoading(true);

    try {
      // Replace with Stellar transaction

      await new Promise((resolve) => setTimeout(resolve, 2000));

      setSuccess(true);
      setMessage(`Successfully sent ${amount} XLM`);

      const result = await sendXlmPayment({
        sender: address,
        receiver: DONATION_ADDRESS,
        amount,
      });

      setHash(result.hash);
      setMessage("Transaction successful");
    } catch {
      setSuccess(false);
      setMessage("Transaction Failed");
    }

    setLoading(false);
  }

  return (
    <>
      <Header />

      <main className="mx-auto max-w-6xl px-6">
        <Hero />

        <div className="grid gap-6 lg:grid-cols-2">
          <WalletConnect
            connected={connected}
            address={address}
            onConnect={connectWallet}
            onDisconnect={disconnectWallet}
          />

          <BalanceCard balance={balance} />

          <QRCodeCard address={address} />

          <TipForm onSend={sendTip} />
        </div>

        <div className="mt-8">
          <TransactionStatus
            loading={loading}
            success={success}
            message={message}
            hash={hash}
          />
        </div>
      </main>

      <Footer />
    </>
  );
}