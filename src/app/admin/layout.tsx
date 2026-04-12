import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  
  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <nav className="bg-black/50 border-b border-white/10 p-4 flex justify-between items-center px-8">
        <h1 className="text-xl font-bold font-[family-name:var(--font-oswald)] tracking-wider">
          <span className="text-[var(--color-levitation-purple)]">ADMIN</span> DASHBOARD
        </h1>
        <div className="flex items-center gap-4 text-sm text-gray-400">
          <span>Welcome, {session.username}</span>
          <form action="/api/auth/logout" method="POST">
            <button type="submit" className="text-red-400 hover:text-red-300 transition-colors">Logout</button>
          </form>
        </div>
      </nav>
      {children}
    </div>
  );
}
