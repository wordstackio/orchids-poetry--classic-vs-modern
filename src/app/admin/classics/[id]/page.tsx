"use client";

import { useUser } from "@/context/UserContext";
import ClassicPoemForm from "@/components/admin/ClassicPoemForm";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function EditClassicPoemPage() {
  const { allClassics } = useUser();
  const { id } = useParams();
  
  const poem = allClassics.find(p => p.id === id);

  if (!poem) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-6">
        <div className="w-16 h-16 bg-gray-50 dark:bg-zinc-950 rounded-3xl flex items-center justify-center">
          <ArrowLeft className="w-8 h-8 text-gray-300" />
        </div>
        <div>
          <h1 className="text-2xl font-black uppercase tracking-tighter">Poem Not Found</h1>
          <p className="text-xs font-black uppercase tracking-widest text-gray-400 mt-2">The classic poem you're looking for doesn't exist.</p>
        </div>
        <Link 
          href="/admin/classics"
          className="bg-black dark:bg-white text-white dark:text-black px-8 py-3 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:opacity-90 transition-opacity"
        >
          Return to Classics
        </Link>
      </div>
    );
  }

  return <ClassicPoemForm initialData={poem} isEditing={true} />;
}
