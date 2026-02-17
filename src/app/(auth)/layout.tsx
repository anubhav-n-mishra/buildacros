export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-primary">
      <div className="grid-background absolute inset-0 opacity-30" />
      <div className="relative w-full max-w-md px-6">{children}</div>
    </div>
  );
}
