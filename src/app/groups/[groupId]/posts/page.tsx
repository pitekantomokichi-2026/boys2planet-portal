import { Suspense } from "react";
import PostsClient from "./PostsClient";

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-zinc-950" />}>
      <PostsClient />
    </Suspense>
  );
}
