import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Software factories",
};

export default function SoftwareFactoriesPage() {
  return (
    <div className="flex min-h-svh items-center justify-center p-6">
      <h1 className="text-2xl font-medium">
        building software factories is hard
      </h1>
    </div>
  );
}
