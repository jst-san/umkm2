import { programConfig } from "@/config/program.config";
import { toRp } from "@/lib/formatter";
import { FinancingScheme } from "@/types/models";
import { ArrowUpRight, Circle, Dot } from "lucide-react";
import Link from "next/link";

const status: Record<string, string> = {
  submitted: "Ajuan Terkirim",
  under_review: "Sedang Direview",
  approved: "Sedang Berjalan",
  rejected: "Ajuan Ditolak",
};

const colors: Record<string, string> = {
  submitted: "bg-blue-100/50 text-blue-400",
  under_review: "bg-amber-100/50 text-amber-400",
  approved: "bg-emerald-100/50 text-emerald-400",
  rejected: "bg-red-100/50 text-red-400",
};

export default function ProgramCard({
  data,
}: {
  data: FinancingScheme & { status: string };
}) {
  return (
    <div className="bg-white w-full border-b-2 border-emerald-500 rounded-xl shadow-xs overflow-hidden relative">
      {Boolean(data.status) && (
        <div
          className={`flex items-center gap-2 absolute text-xs right-1 top-1 py-1 px-3 ${colors[data.status]} rounded-full border-b`}
        >
          {status[data.status]}
        </div>
      )}
      <img
        src={data.image || programConfig.fallbackImg}
        className="w-full aspect-16/9 bg-slate-200"
      />
      <div className="p-6">
        <h6 className="text-xl font-semibold">{data.name}</h6>
        <p className="text-sm text-slate-500 line-clamp-3">
          {data.description}
        </p>
        <div className="bg-slate-100 p-3 border-t mt-3 border-emerald-500 rounded-md space-y-1">
          <div className="flex justify-between text-sm text-slate-600">
            <div>Max pinjaman</div>
            <div className="text-emerald-500">{toRp(data.max_amount)}</div>
          </div>
          <div className="flex justify-between text-sm text-slate-600">
            <div>Max cicilan</div>
            <div className="text-emerald-500">{data.max_tenor} Bulan</div>
          </div>
          <div className="flex justify-between text-sm text-slate-600">
            <div>Bunga cicilan</div>
            <div className="text-emerald-500">{data.interest_rate}%</div>
          </div>
        </div>
        <Link
          className="btn-primary mt-3 justify-center flex items-center gap-3"
          href={`/programs/${data.id}`}
        >
          Lihat <ArrowUpRight size={14} />
        </Link>
      </div>
    </div>
  );
}
