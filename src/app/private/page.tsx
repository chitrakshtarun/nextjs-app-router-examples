import PrivatePageComponent from "./_components/page";

const SecuredPage = () => {
  return (
    <div className="flex flex-col gap-8">
      <p>
        This route is inside <code className="text-slate-400">{`/app/private/page.tsx`}</code>, so it is accessible as a
        URL.
      </p>
      <PrivatePageComponent />
    </div>
  );
};

export default SecuredPage;
