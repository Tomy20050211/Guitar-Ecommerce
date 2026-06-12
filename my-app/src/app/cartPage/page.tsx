"use client";

import { Spinner } from "@heroui/react";

export default function CartPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center px-6 py-10">
        <Spinner color="current" />
      </div>
    </div>
  );
}

