"use client";

import BusinessCard from "../components/BusinessCard";
import { Plus } from "lucide-react";
import Link from "next/link";
import { UMKM } from "@/types/models";
import { api } from "@/lib/api";
import { useEffect, useState } from "react";

export default function BusinessPage() {
  const [umkms, setUmkms] = useState<UMKM[]>([]);

  useEffect(() => {
    (async () => {
      await getUmkms();
    })();
  }, []);

  const getUmkms = async () => {
    const {
      data: { umkms },
    }: { data: { umkms: UMKM[] } } = await api.get("/umkm");
    setUmkms(umkms);
  };

  const handleDelete = async (id: number) => {
    const res = await api.delete(`/umkm/${id}`);
    await getUmkms();
  };
  return (
    <div>
      <div className="p-6">
        <div className="flex justify-between">
          <h2 className="text-xl">Bisnis</h2>
          <Link
            className="w-max p-2 bg-emerald-500 rounded"
            href="/business/add"
          >
            <Plus className="text-white" size={16} />
          </Link>
        </div>
        <div className="mt-6 flex flex-col gap-3">
          {umkms.map((i) => (
            <BusinessCard data={i} handleDelete={handleDelete} />
          ))}
        </div>
      </div>
    </div>
  );
}
