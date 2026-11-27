import { programConfig } from "@/config/program.config";
import { programs } from "@/data/mockup";
import { api } from "@/lib/api";
import { toRp } from "@/lib/formatter";
import { FinancingScheme } from "@/types/models";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  try {
    const { id } = await params;

    const res = await api.get(`/financing-schemes/${id}`);

    const data = res.data.scheme as FinancingScheme;

    const status = null;
    return (
      data !== undefined && (
        <div>
          <div className="sticky inset-0 z-999 h-20 flex items-center px-6 border-b border-slate-200 bg-white">
            <Link href="/programs">
              <ArrowLeft size={18} />
            </Link>
          </div>
          <div className="p-6">
            <img
              className="w-full aspect-16/9 object-cover object-center bg-slate-100 rounded-xl overflow-hidden border border-slate-200"
              src={data?.image ?? programConfig.fallbackImg}
            />

            <h2 className="mt-3 text-3xl font-semibold">{data?.name}</h2>

            <div className="mt-6">
              {status === null ? (
                <>
                  <div className="bg-slate-100 p-3 border-t mt-3 border-emerald-500 rounded-md space-y-1">
                    <div className="flex justify-between text-sm text-slate-600">
                      <div>Max pinjaman</div>
                      <div className="text-emerald-500">
                        {toRp(data.max_amount)}
                      </div>
                    </div>
                    <div className="flex justify-between text-sm text-slate-600">
                      <div>Max cicilan</div>
                      <div className="text-emerald-500">
                        {data.max_tenor} Bulan
                      </div>
                    </div>
                    <div className="flex justify-between text-sm text-slate-600">
                      <div>Bunga cicilan</div>
                      <div className="text-emerald-500">
                        {data.interest_rate}%
                      </div>
                    </div>
                  </div>
                  <Link
                    href={`/programs/${id}/application`}
                    className="mt-3 btn-primary flex justify-center items-center"
                  >
                    Ajukan
                  </Link>
                </>
              ) : (
                <div></div>
              )}
            </div>

            <div className="mt-6">
              <h3 className="text-xl font-medium">Deskripsi</h3>
              <p className="text-slate-600 leading-tight">
                {data?.description}
              </p>
            </div>
          </div>
        </div>
      )
    );
  } catch (err) {}
}
