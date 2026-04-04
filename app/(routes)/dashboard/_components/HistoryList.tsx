"use client";

import Image from "next/image";
import { MessageSquare, Clock, ChevronRight } from "lucide-react";

export type ConsultationHistory = {
  id: string;
  doctorName: string;
  specialist: string;
  doctorImage: string;
  date: string;
  summary: string;
};

interface HistoryListProps {
  history: ConsultationHistory[];
}

export default function HistoryList({ history }: HistoryListProps) {
  if (history.length === 0) {
    return (
      <section>
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Consultation History</h2>
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white px-6 py-14 text-center">
          <div className="relative mb-5 h-28 w-28 sm:h-36 sm:w-36">
            <Image
              src="/medical-assistance.png"
              alt="No consultations yet"
              fill
              className="object-contain"
            />
          </div>
          <h3 className="text-base font-semibold text-gray-800 sm:text-lg">No consultations yet</h3>
          <p className="mt-2 max-w-xs text-sm text-gray-500 leading-relaxed">
            Your past consultations with AI doctors will appear here. Start your first consultation to get
            personalised health guidance.
          </p>
          <div className="mt-5 flex items-center gap-2 text-xs text-gray-400">
            <Clock className="h-3.5 w-3.5" />
            <span>Sessions are saved automatically</span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section>
      <h2 className="mb-4 text-lg font-semibold text-gray-900">Consultation History</h2>
      <div className="flex flex-col gap-3">
        {history.map((item) => (
          <div
            key={item.id}
            className="group flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-4 hover:border-blue-200 hover:shadow-sm transition-all duration-150 cursor-pointer"
          >
            {/* Doctor avatar */}
            <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-full ring-2 ring-gray-100">
              <Image src={item.doctorImage} alt={item.specialist} fill className="object-cover object-top" />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-gray-900 truncate">{item.specialist}</span>
                <span className="hidden sm:inline rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-600">
                  {item.date}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-gray-500 truncate">{item.summary}</p>
            </div>

            {/* Icons */}
            <div className="flex flex-shrink-0 items-center gap-3">
              <MessageSquare className="h-4 w-4 text-gray-300 group-hover:text-blue-400 transition-colors" />
              <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-blue-400 transition-colors" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
