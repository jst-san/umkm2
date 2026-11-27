"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ApplicationPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<{
    business_name?: string;
    address?: string;
  }>({});

  const input = (
    data: Partial<{
      business_name?: string;
      address?: string;
    }>,
  ) => setFormData({ ...formData, ...data });

  const handleSubmit = async () => {
    try {
      const res = await api.post("/umkm", {
        user_id: 4,
        ...formData,
      });

      if (!res.data) {
        throw new Error("Gagal terkirim");
      }
      return router.replace("/business");
    } catch (err) {
      alert(err);
    }
  };

  return (
    <div>
      <div className="sticky inset-0 z-999 h-20 flex items-center px-6 border-b border-slate-200 bg-white">
        <Link href="/business">
          <ArrowLeft size={18} />
        </Link>
      </div>
      <div className="w-full h-full flex items-center justify-center">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
          className="w-full max-w-md px-6 py-12 flex flex-col gap-12"
        >
          <h2 className="text-3xl text-center">Tambah Bisnis</h2>

          <div className="">
            <label htmlFor="business_name">Nama</label>
            <input
              className="mt-1 bg-slate-100 p-2 w-full"
              id="business_name"
              type="text"
              value={formData.business_name}
              onChange={(e) =>
                input({
                  business_name: e.target.value,
                })
              }
            />
          </div>
          <div className="">
            <label htmlFor="address">Alamat</label>
            <input
              className="mt-1 bg-slate-100 p-2 w-full"
              id="address"
              type="text"
              value={formData.address}
              onChange={(e) =>
                input({
                  address: e.target.value,
                })
              }
            />
          </div>

          <button className="btn-primary">Tambah</button>
        </form>
      </div>
    </div>
  );
}
