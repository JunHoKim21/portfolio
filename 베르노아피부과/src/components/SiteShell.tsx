"use client";

import { useState } from "react";
import Header from "./Header";
import FloatingActions from "./FloatingActions";
import Footer from "./Footer";
import ClinicModal, { ClinicModalType } from "./ClinicModal";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const [modalType, setModalType] = useState<ClinicModalType>(null);

  return (
    <>
      <Header />
      <FloatingActions onOpenLocation={() => setModalType("location")} />
      <main>{children}</main>
      <Footer onOpenModal={(type) => setModalType(type)} />
      <ClinicModal
        modalType={modalType}
        activeJournal={null}
        onClose={() => setModalType(null)}
      />
    </>
  );
}
