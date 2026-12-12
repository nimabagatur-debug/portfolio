import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SimulatorsPage } from "@/components/SimulatorsPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Network Simulators",
  description: `Free browser-based WDM, PTN and IP network simulators for training engineers, built by ${site.name}.`,
  alternates: { canonical: "/simulators/" },
};

export default function Page() {
  return (
    <>
      <Header page="simulators" />
      <main id="main">
        <SimulatorsPage />
      </main>
      <Footer />
    </>
  );
}
