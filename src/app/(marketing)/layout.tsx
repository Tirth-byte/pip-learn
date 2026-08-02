import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="h-14 border-b border-border flex items-center justify-between px-6 sticky top-0 bg-background/95 backdrop-blur z-10">
        <Link href="/">
          <Logo />
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium hover:underline underline-offset-4">
            Log in
          </Link>
          <Button asChild className="h-8 rounded px-4 text-xs">
            <Link href="/signup">Sign up</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1 flex flex-col">{children}</main>
    </div>
  );
}
