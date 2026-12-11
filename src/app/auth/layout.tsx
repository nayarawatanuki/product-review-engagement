import { BrandPanel } from "@/components/brand/brand-panel";
import { Logo } from "@/components/brand/logo";

export default function AuthLayout({ children }: LayoutProps<"/auth">) {
  return (
    <div className="grid flex-1 lg:grid-cols-[1.1fr_1fr]">
      <BrandPanel />
      <main className="flex flex-col items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <Logo className="mb-8 lg:hidden" />
          {children}
        </div>
      </main>
    </div>
  );
}
