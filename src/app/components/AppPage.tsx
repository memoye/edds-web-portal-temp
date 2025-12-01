import { AppUser } from "./AppUser";

export function AppPage({
  title,
  actions,
  children,
}: {
  title: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="sticky top-0 z-100 mb-5 flex shrink-0 items-center justify-between gap-2 border-b bg-surface py-5.5 transition-[width,height] ease-linear">
        <h1 className="flex-1 text-title-h6">{title}</h1>

        <div className="flex gap-2">
          {actions}
          <AppUser />
        </div>
      </header>

      <main>{children}</main>
    </>
  );
}
