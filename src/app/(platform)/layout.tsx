export default function PlatformLayout({ children }: LayoutProps<"/">) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8">
      {children}
    </main>
  );
}
