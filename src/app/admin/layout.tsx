export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen pt-16 bg-slate-200">
      {children}
    </div>
  );
}
