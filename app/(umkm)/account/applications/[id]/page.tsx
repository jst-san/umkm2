import ProgramCountdown from "@/app/(umkm)/components/ProgramCountdown";
import { colors, message } from "@/data/status";
import { api } from "@/lib/api";
import { toRp } from "@/lib/formatter";
import { FinancingScheme, FundingApplication, UMKM } from "@/types/models";
import dayjs from "dayjs";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default async function ApplicationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const {
    data: { application },
  }: { data: { application: FundingApplication } } = await api.get(
    `/funding-applications/${id}`,
  );


  const {
    data: { umkm },
  }: { data: { umkm: UMKM } } = await api.get(`/umkm/${application.umkm_id}`);

  const {
    data: { scheme },
  }: { data: { scheme: FinancingScheme } } = await api.get(
    `/financing-schemes/${application.scheme_id}`,
  );

  return (
    <div>
      <div className="sticky inset-0 z-999 h-20 flex items-center px-6 border-b border-slate-200 bg-white">
        <Link href="/account/applications">
          <ArrowLeft size={18} />
        </Link>
      </div>
      <div className="p-6">
        <h2 className="mt-3 text-3xl font-semibold">{scheme.name}</h2>

        <div className="mt-6">
          <div className={`text-sm p-3 border ${colors[application.status]}`}>
            Status : <br />
            {message[application.status]}
          </div>
        </div>

        <div className="mt-12">
          <h3 className="text-xl">Detail</h3>

          <div>
            <div className="bg-slate-100 p-3 border-t mt-3 border-emerald-500 rounded-md space-y-1">
              <div className="flex justify-between text-sm text-slate-600">
                <div>Nama bisnis</div>
                <div>{umkm.business_name}</div>
              </div>
              <div className="flex justify-between text-sm text-slate-600">
                <div>Dinjaman</div>
                <div>{toRp(application.amount)}</div>
              </div>
              <div className="flex justify-between text-sm text-slate-600">
                <div>Jangka waktu cicilan</div>
                <div>{application.tenor} Bulan</div>
              </div>
              <div className="flex justify-between text-sm text-slate-600">
                <div>Bunga cicilan</div>
                <div>{scheme.interest_rate}%</div>
              </div>
              <div className="flex justify-between text-sm text-slate-600">
                <div>Batas waktu</div>
                <div className="text-red-400">
                  {application.status === "approved" && (
                    <ProgramCountdown
                      startedAt={dayjs(application.updated_at).unix()}
                      duration={60 * 60 * 24 * 30 * application.tenor}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>

          <Link
            className="btn-primary mt-3 justify-center flex items-center gap-3"
            href={`/programs/${scheme.id}`}
          >
            Lihat Program <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
