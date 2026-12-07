export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-insuffle min-h-screen bg-[#02040a] text-white">
      {children}
    </div>
  );
}
