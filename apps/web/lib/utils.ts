import { WebsiteTicks } from "@/components/types";
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const BACKEND_URL= process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001/api/v1"

export function calculateUptimePercentage(websiteTicks: WebsiteTicks[] = []) {
    const uptime = websiteTicks.length
        ? (
            websiteTicks.filter(t => t.status === "Up").length /
            websiteTicks.length
        ) * 100
        : 0;
    const uptimePercentage = uptime.toFixed(2);
    return uptimePercentage;
}