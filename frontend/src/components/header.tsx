import Link from "next/link";
import { serverGet } from "@/lib/server-api";

type Account = {
  id: number;
  name: string;
  email: string;
  createdAt: string;
};

export async function Header() {
  const [me] = await Promise.all([
    serverGet<{ account: Account }>("/account/me"),
  ]);

  const account = me?.account ?? null;

  return (
    <header className="flex items-center justify-between border-b border-black/10 px-6 py-3 dark:border-white/10">
      <nav className="flex items-center gap-4">
        <Link href="/" className="text-sm font-semibold">
          Memory Game
        </Link>
        <Link
          href="/ranking"
          className="text-sm text-black/70 hover:text-black dark:text-white/70 dark:hover:text-white"
        >
          ランキング
        </Link>
      </nav>
      {account && (
        <span className="text-sm text-black/70 dark:text-white/70">
          {account.name}
        </span>
      )}
    </header>
  );
}
