import { ImportedText } from "@/app/(homepage)/components/imported-text";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const HomePage = () => {
  return (
    <div className="flex flex-col gap-8">
      <p>Home Page</p>
      <p>
        Notice how the folder structure is <code className="text-slate-400">{`/app/(homepage)/page.tsx`}</code> but the
        url is simply <code className="text-slate-400">{`/`}</code>
      </p>
      <p>This is because (groups) are simply ignored in the URL, and add convenience.</p>
      <ImportedText />
      <div className="flex flex-col">
        Grouped Routes:
        <div className="flex gap-8">
          <Button asChild className="p-0 underline" variant={"link"}>
            <Link href="/privacy-policy">Privacy Policy</Link>
          </Button>
          <Button asChild className="p-0 underline" variant={"link"}>
            <Link href="/terms-and-conditions">Terms and Conditions</Link>
          </Button>
        </div>
      </div>
      <div className="flex flex-col">
        Route with Private Folder:
        <div className="flex gap-8">
          <Button asChild className="p-0 underline" variant={"link"}>
            <Link href="/private">Private</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
