"use client";

import StoreProvider from "@/state/redux";

const Providers = ({ children }: { children: React.ReactNode }) => {
  return <StoreProvider>{children}</StoreProvider>;
};

export default Providers;
// This file is used to wrap the application with providers like Redux, Context API, etc.
