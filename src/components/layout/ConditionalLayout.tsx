"use client";

/**
 * ConditionalLayout
 * Hides the main site Header and Footer when the user is inside
 * the Keystatic admin panel (/keystatic/...).
 */
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";

const Chatbot = dynamic(() => import("@/components/ui/Chatbot"), { ssr: false });

export default function ConditionalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/keystatic");
  const [showChatbot, setShowChatbot] = useState(false);

  useEffect(() => {
    const enableChatbot = () => setShowChatbot(true);

    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(enableChatbot, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }

    const timer = setTimeout(enableChatbot, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <Header />
      <main className="pt-[70px]">{children}</main>
      <Footer />
      {showChatbot ? <Chatbot /> : null}
    </>
  );
}
