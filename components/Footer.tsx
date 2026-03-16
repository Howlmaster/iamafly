import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#06060f] border-t border-white/10 mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">🪰</span>
              <span className="text-lg font-bold text-white">
                iam<span className="text-violet-400">a</span>fly
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              For everyone who feels like the universe has a personal vendetta
              against them. You are not alone. You are not cursed. You are just
              a fly — and flies are resilient.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
              Navigate
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/books", label: "Browse Books" },
                { href: "/library", label: "My Library" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-500 hover:text-violet-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
              About
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              All purchases are made with ETH on the Ethereum network. Connect
              your wallet to buy and read books instantly. Your purchases are
              linked to your wallet address.
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} iamafly. All rights reserved.
          </p>
          <p className="text-xs text-gray-600">
            Built for the unlucky ones.{" "}
            <span className="text-violet-500">imafly.online</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
