import { Button } from "@/components/ui/button";
import Link from "next/link";

const PrivatePageComponent = () => {
  return (
    <div>
      This <code className="text-slate-400">{`<PrivatePageComponent />`}</code> inside a private folder:{" "}
      <code className="text-slate-400">{`/app/private/_components/page.tsx`}</code>. So, you cannot access it as a{" "}
      <Button asChild className="p-0 underline" variant={"link"}>
        <Link href="/private/_components">URL</Link>
      </Button>
      , and it will return a 404.
    </div>
  );
};

export default PrivatePageComponent;
