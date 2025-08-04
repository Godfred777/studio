import Link from "next/link";
import { AppLogo } from "@/components/icons";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-secondary p-4">
      <div className="mb-8 flex items-center gap-3">
        <Link href="/" className="flex items-center gap-2">
          <AppLogo className="h-10 w-10 text-primary" />
          <span className="font-headline text-3xl font-bold text-foreground">EcoSnap</span>
        </Link>
      </div>
      {children}
    </div>
  );
}
