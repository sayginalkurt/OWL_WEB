import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import messages from "../../../messages/en.json";

export default function PublicLegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  setRequestLocale("en");

  return (
    <NextIntlClientProvider locale="en" messages={messages}>
      <div lang="en" className="flex min-h-screen flex-col">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </div>
    </NextIntlClientProvider>
  );
}
