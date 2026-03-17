"use client";

import type { Website } from "@/components/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { format } from "date-fns";
import { AlertCircle, Check, Trash2, X } from "lucide-react";
import { Spinner } from "../ui/spinner";

interface WebsiteTableProps {
  websites: Website[];
  onDelete: (id: string) => void;
  onSelectWebsite: (id: string) => void;
}

export function WebsiteTable({
  websites,
  onDelete,
  onSelectWebsite,
}: WebsiteTableProps) {
  if (websites.length === 0) {
    return (
      <Card className="border-0 shadow-lg bg-white dark:bg-slate-900">
        <CardContent className="pt-16 pb-16">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-lg">
                <AlertCircle className="w-8 h-8 text-slate-400 dark:text-slate-500" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
              No websites being monitored
            </h3>
            <p className="text-slate-600 dark:text-slate-400 max-w-sm mx-auto">
              Start monitoring your websites by adding your first one.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-0 shadow-lg bg-white dark:bg-slate-900 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          {/* Header */}
          <thead className="bg-linear-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-800 border-b border-slate-200 dark:border-slate-700">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold">Website</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Response time</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Last Check</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Added</th>
              <th className="px-6 py-4 text-right text-sm font-semibold">Actions</th>
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {websites.map((website) => {
              const tick = website.websiteTicks?.[0];
              const status = tick?.status;

              return (
                <tr
                  key={website.id}
                  onClick={() => onSelectWebsite(website.id)}
                  className="border-b border-slate-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-slate-800 cursor-pointer transition"
                >
                  {/* Website */}
                  <td className="px-6 py-4">
                    <p className="font-semibold text-sm break-all">
                      {website.url}
                    </p>

                    <p
                      className={`text-xs mt-1 font-medium ${status === "Up"
                        ? "text-emerald-600"
                        : status === "Down"
                          ? "text-red-600"
                          : "text-yellow-600"
                        }`}
                    >
                      {status === "Up"
                        ? "● Online"
                        : status === "Down"
                          ? "● Offline"
                          : "Checking"}
                    </p>
                  </td>

                  {/* Status Icon */}
                  <td className="px-6 py-4">
                    {status === "Up" ? (
                      <div className="flex items-center justify-center w-8 h-8 bg-emerald-100 rounded-full">
                        <Check className="w-5 h-5 text-emerald-600" />
                      </div>
                    ) : status === "Down" ? (
                      <div className="flex items-center justify-center w-8 h-8 bg-red-100 rounded-full">
                        <X className="w-5 h-5 text-red-600" />
                      </div>
                    ) : (
                      <div className="flex items-center justify-center w-8 h-8  rounded-full">
                        <Spinner className="text-yellow-500 size-6" />
                      </div>

                    )}
                  </td>

                  {/* Response Time */}
                  <td className="px-6 py-4 text-sm font-semibold">
                    {tick?.response_time_ms
                      ? `${tick.response_time_ms} ms`
                      : "Checking"}
                  </td>

                  {/* Last Check */}
                  <td className="px-6 py-4 text-sm text-foreground">
                    {tick?.createdAt
                      ? format(new Date(tick.createdAt), "MMM dd, HH:mm")
                      : "Checking"}
                  </td>

                  {/* Added */}
                  <td className="px-6 py-4 text-sm text-foreground">
                    {format(new Date(website.createdAt), "MMM dd, yyyy")}
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(website.id);
                      }}
                      className="text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}