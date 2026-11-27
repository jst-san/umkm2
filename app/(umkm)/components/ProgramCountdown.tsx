"use client"

import { useEffect, useState } from "react";
import dayjs from "dayjs";
import durationPlugin from "dayjs/plugin/duration";

dayjs.extend(durationPlugin);

function formatRemaining(totalSeconds: number): string {
  if (totalSeconds <= 0) {
    return "0 detik";
  }

  const d = dayjs.duration(totalSeconds, "seconds");

  if (totalSeconds >= 86400) {
    const months = Math.floor(d.asMonths());
    const afterMonths = d.subtract(months, "months");
    const days = Math.floor(afterMonths.asDays());
    const hours = afterMonths.hours();

    const parts: string[] = [];
    if (months > 0) parts.push(`${months} bulan`);
    if (days > 0) parts.push(`${days} hari`);
    if (hours > 0) parts.push(`${hours} jam`);

    return parts.join(", ") || "1 hari";
  }

  const hours = d.hours();
  const minutes = d.minutes();
  const seconds = d.seconds();

  const parts: string[] = [];
  if (hours > 0) parts.push(`${hours} jam`);
  if (minutes > 0) parts.push(`${minutes} menit`);
  if (seconds > 0 || parts.length === 0) parts.push(`${seconds} detik`);

  return parts.join(", ");
}

export default function ProgramCountdown({
  startedAt,
  duration,
}: {
  startedAt: number;
  duration: number;
}) {
  const [remaining, setRemaining] = useState<number>(() => {
    const elapsed = dayjs().unix() - startedAt;
    return Math.max(0, duration - elapsed);
  });

  useEffect(() => {
    const endTimeMs = (startedAt + duration) * 1000;

    const update = () => {
      const next = Math.max(
        0,
        Math.ceil((endTimeMs - dayjs().valueOf()) / 1000),
      );
      setRemaining(next);

      if (next <= 0) {
        clearInterval(timerId);
      }
    };

    update();
    const timerId = window.setInterval(update, 250);

    return () => clearInterval(timerId);
  }, [startedAt, duration]);

  return <span>{formatRemaining(remaining)}</span>;
}
