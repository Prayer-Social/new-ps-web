import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Admin | Prayer.Social",
    template: "%s | Prayer.Social Admin",
  },
  description: "Prayer.Social administration portal",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-[#F8F7FA] text-brand-ink">
      {children}
    </div>
  );
}