import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ToolkitPage } from "@/components/ToolkitPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Toolkit — simulators, tools and lessons",
  description: `Free browser-based WDM, PTN and IP network simulators, an alarm handbook, tools and lessons for engineers, built by ${site.name}.`,
  alternates: { canonical: "/toolkit/" },
};

export default function Page() {
  return (
    <>
      <Header page="toolkit" />
      <main id="main">
        <ToolkitPage />
      </main>
      <Footer />
    </>
  );
}
