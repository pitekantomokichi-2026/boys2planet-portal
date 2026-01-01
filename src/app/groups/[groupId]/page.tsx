import { Suspense } from "react";
import GroupDetailClient from "./GroupDetailClient";

export default function Page() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white pt-[100px] md:pt-[120px]">
      <Suspense fallback={<div className="text-center py-20">Loading...</div>}>
        <GroupDetailClient />
      </Suspense>
    </div>
  );
}