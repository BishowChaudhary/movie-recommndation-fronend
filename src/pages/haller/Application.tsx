import { useEffect } from "react";
import { HallerLayout } from "@/components/haller/HallerLayout";
import { HallerKyc } from "@/components/halls/HallerKyc";

export default function HallerApplication() {
  useEffect(() => {
    document.title = "Application · Haller Dashboard";
  }, []);

  return (
    <HallerLayout title="KYC Application" subtitle="Submit business details & documents for verification">
      <div className="mx-auto max-w-5xl">
        <HallerKyc />
      </div>
    </HallerLayout>
  );
}
