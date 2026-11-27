"use client";

import ProgramCard from "../components/ProgramCard";
import { api } from "@/lib/api";
import { FinancingScheme } from "@/types/models";
import { useEffect, useState } from "react";

export default function ProgramsPage() {
  const [scheme, setScheme] = useState<FinancingScheme[]>([]);
  const applied_programs: Record<number, string> = {
    1: "submitted",
    2: "approved",
    3: "under_review",
    4: "rejected",
  };

  useEffect(() => {
    (async () => {
      const res = await fetch(
        "http://192.168.180.206:8000/api/financing-schemes",
      );
      const { scheme } = await res.json();
      setScheme(scheme);
    })();
  }, []);

  return (
    <>
      <div>
        <div className="p-6 grid grid-cols-1 gap-3">
          {scheme.map((i: FinancingScheme) => (
            <ProgramCard data={{ ...i, status: applied_programs[i.id] }} />
          ))}
        </div>
      </div>
    </>
  );
}
