"use client";

import { Box, DollarSign, Store, User } from "lucide-react";
import icon from "lucide-react/icons/";
import { useRouter } from "next/navigation";

export default function Tabs() {
  const router = useRouter();

  const tabs = [
    { label: "Program", icon: Box, href: "/programs" },
    { label: "Bisnis", icon: Store, href: "/business" },
    { label: "Akun", icon: User, href: "/account" },
  ];

  return (
    <div className="fixed left-0 bottom-0 w-full h-20 bg-white border-t border-slate-200">
      <div className="flex gap-12 justify-center items-center w-full h-full">
        {tabs.map((t) => (
          <button
            className="flex flex-col items-center"
            onClick={() => router.push(t.href)}
          >
            <t.icon size={18} />
            <div className="text-xs text-center">{t.label}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
