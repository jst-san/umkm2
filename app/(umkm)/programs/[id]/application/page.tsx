"use client";

import { programs } from "@/data/mockup";
import { redirect, useParams } from "next/navigation";
import type { FundingApplication, UMKM } from "@/types/models";
import { useEffect, useState } from "react";
import { ArrowLeft, ChevronDown, ChevronUp } from "lucide-react";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AxiosError } from "axios";

export default function ApplicationPage() {
  const [umkms, setUmkms] = useState<UMKM[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const router = useRouter();
  const { id } = useParams();

  const data = programs.find((p) => p.id === Number(id));

  const status = null;

  if (status !== null) return redirect(`/programs/${id}`);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [formData, setFormData] = useState<{
    umkm_id?: number;
    amount?: number;
    tenor?: number;
  }>({});

  useEffect(() => {
    (async () => {
      const { data } = await api.get("/umkm");
      setUmkms(data.umkms);
    })();
  }, []);

  const input = (
    data: Partial<{ umkm_id?: number; amount?: number; tenor?: number }>,
  ) => setFormData({ ...formData, ...data });

  const toggle = (data: Record<string, boolean>) =>
    setOpen({ ...open, ...data });

  const handleSubmit = async () => {
    setErrors({});
    try {
      const { data } = await api.post("/funding-applications", {
        id: 1,
        scheme_id: Number(id),
        ...formData,
      });

      if (!data) {
        throw new Error("Gagal terkirim");
      }
      return router.replace(`/account/applications/${data.user.id}`);
    } catch (err) {
      if (err instanceof AxiosError) {
        setErrors(err.response?.data.errors ?? {});
      }
    }
  };

  return (
    <div>
      <div className="sticky inset-0 z-999 h-20 flex items-center px-6 border-b border-slate-200 bg-white">
        <Link href={`/programs/${id}`}>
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
          <h2 className="text-3xl text-center">Ajukan</h2>

          <div className="flex flex-col">
            <label htmlFor="tenor">Pilih bisnis</label>
            <div className="relative">
              <button
                type="button"
                className="w-full py-2.5 px-5 flex justify-between bg-slate-100 rounded"
                onClick={() => toggle({ selectBusiness: !open.selectBusiness })}
              >
                {umkms.find((i) => i.id === formData.umkm_id)?.business_name ||
                  "Pilih"}
                {open.selectBusiness ? (
                  <ChevronUp size={18} />
                ) : (
                  <ChevronDown size={18} />
                )}
              </button>
              <div
                hidden={!open.selectBusiness}
                className="absolute z-50 top-full translate-y-1 w-full flex flex-col bg-white border border-slate-200 rounded"
              >
                {umkms.map((i) => (
                  <button
                    type="button"
                    className="w-full flex px-5 py-2.5"
                    onClick={() => {
                      input({ umkm_id: i.id });
                      toggle({ selectBusiness: false });
                    }}
                  >
                    {i.business_name}
                  </button>
                ))}
              </div>
            </div>
            {errors.umkm_id && (
              <div className="text-sm text-slate-600 mt-1">
                {errors.umkm_id}
              </div>
            )}
          </div>
          <div className="">
            <label htmlFor="amount">Jumlah (Rp)</label>
            <input
              className="mt-1 bg-slate-100 p-2 w-full"
              id="amount"
              type="number"
              value={formData.amount}
              onChange={(e) =>
                input({
                  amount:
                    Number(e.target.value) == 0
                      ? undefined
                      : Number(e.target.value),
                })
              }
            />
            {errors.amount && (
              <div className="text-sm text-slate-600 mt-1">
                {errors.amount}
              </div>
            )}
          </div>
          <div className="">
            <label htmlFor="tenor">Jangka waktu (bulan)</label>
            <input
              className="mt-1 bg-slate-100 p-2 w-full"
              id="tenor"
              type="number"
              value={formData.tenor}
              onChange={(e) =>
                input({
                  tenor:
                    Number(e.target.value) == 0
                      ? undefined
                      : Number(e.target.value),
                })
              }
            />
            {errors.tenor && (
              <div className="text-sm text-slate-600 mt-1">{errors.tenor}</div>
            )}
          </div>

          <button className="btn-primary">Kirim</button>
        </form>
      </div>
    </div>
  );
}
