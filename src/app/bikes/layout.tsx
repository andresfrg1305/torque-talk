import { CompareProvider } from "@/context/compare-context";
import React from "react";

export default function BikesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <CompareProvider>{children}</CompareProvider>;
}
