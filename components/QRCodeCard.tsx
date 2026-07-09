"use client";

import { QRCodeSVG } from "qrcode.react";

interface Props {
  address: string;
}

export default function QRCodeCard({ address }: Props) {
  return (
    <div className="rounded-xl border p-6 text-center">
      <h3 className="mb-4 text-lg font-semibold">
        Donate via QR
      </h3>

      <QRCodeSVG
        value={address}
        size={220}
      />

      <p className="mt-4 break-all text-sm">
        {address}
      </p>
    </div>
  );
}