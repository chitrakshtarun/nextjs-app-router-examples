import "@/app/globals.css";
import { ReactNode } from "react";

export default function LegalLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div className="flex flex-col gap-8">
      <p>
        Both the privacy policy and terms and conditions pages are inside the{" "}
        <code className="text-slate-400">(legal)</code> layout. That is why,{" "}
        <code className="text-slate-400">{`/app/(legal)/layout.tsx`}</code> takes effect and you can see this text on
        both routes. This is where grouping is helpful, you can group routes requiring a shared layout together.
      </p>
      {children}
    </div>
  );
}
