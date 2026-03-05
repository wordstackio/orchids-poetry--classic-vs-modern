"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditRedirectPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  useEffect(() => {
    if (id) {
      router.replace(`/create?edit=${id}`);
    } else {
      router.replace("/dashboard/poems");
    }
  }, [id, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-black">
      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-[#ff4d4d]" />
    </div>
  );
}
