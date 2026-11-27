"use client";

import { api } from "@/lib/api";
import { UMKM } from "@/types/models";
import { Edit, Store, Trash } from "lucide-react";
import Link from "next/link";

export default function BusinessCard({
  data,
  handleDelete,
}: {
  data: UMKM;
  handleDelete: (id:number) => void;
}) {
  return (
    <div className="p-1.5 flex gap-3">
      <div className="p-3 bg-emerald-100 rounded-md">
        <Store className="text-emerald-500" size={24} />
      </div>
      <div className="flex flex-col flex-1">
        <div className="line-clamp-1">{data.business_name}</div>
        <div className="line-clamp-1 text-sm text-slate-600">
          {data.address}
        </div>
      </div>
      <div className="flex gap-2 items-center">
        <Link className="" href={`/business/${data.id}/edit`}>
          <Edit size={16} />
        </Link>
        <button onClick={() => handleDelete(data.id)}>
          <Trash size={16} />
        </button>
      </div>
    </div>
  );
}
