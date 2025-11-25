export const ImportedText = () => {
  return (
    <div className="flex flex-col gap-8">
      <p>
        This imported text is the <code className="text-slate-400">{`<ImportedText />`}</code> component comes from the{" "}
        <code className="text-slate-400">{`components`}</code> directory inside the{" "}
        <code className="text-slate-400">{`(homepage)`}</code> directory
      </p>
      <p>
        Since we have to import this, we will include the group in the import:
        <code className="text-slate-400">{` import { ImportedText } from "@/app/(homepage)/components/imported-text";`}</code>
      </p>
    </div>
  );
};
