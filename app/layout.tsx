import "./globals.css";
import Link from "next/link";
import { ToastProvider } from "@/components/ToastProvider";


export const metadata = {
  title: "RentOrBuyTool",
  description: "City-based Rent vs Buy vs Rent+Invest scenario modeling (ranges, not advice)."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 min-h-screen flex flex-col">
        <ToastProvider>
          <header className="border-b bg-white">
            <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
              <Link href="/" className="font-semibold">RentOrBuyTool</Link>
              <nav className="flex gap-4 text-sm text-gray-600">
                <Link href="/tool" className="hover:text-gray-900">Tool</Link>
                <Link href="/methodology" className="hover:text-gray-900">Methodology</Link>
                <Link href="/sources" className="hover:text-gray-900">Sources</Link>
                <Link href="/disclaimer" className="hover:text-gray-900">Disclaimer</Link>
              </nav>
            </div>
          </header>

          <div className="flex-1">{children}</div>

          <footer className="border-t bg-white">
            <div className="mx-auto max-w-6xl px-4 py-6 text-xs text-gray-600">
              © {new Date().getFullYear()}{" "}
              <a className="underline" href="https://rentorbuytool.com">rentorbuytool.com</a>{" "}
              — Educational scenario modeling only.
            </div>
          </footer>
        </ToastProvider>
      </body>
    </html>
  );
}
