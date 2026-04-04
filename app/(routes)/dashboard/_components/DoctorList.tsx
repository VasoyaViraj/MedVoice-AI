"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Lock, Stethoscope } from "lucide-react";
import { AIDoctorAgents } from "@/lib/list";

export default function DoctorList() {
  const router = useRouter();

  return (
    <section>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Available Specialists</h2>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
          {AIDoctorAgents.length} doctors
        </span>
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {AIDoctorAgents.map((doc) => (
          <div
            key={doc.id}
            onClick={() => {
              if (!doc.subscriptionRequired) {
                router.push(`/consultation?doctorId=${doc.id}`);
              }
            }}
            className={`group relative flex flex-col rounded-2xl border bg-white p-5 transition-all duration-200
              ${
                doc.subscriptionRequired
                  ? "border-gray-100 cursor-default"
                  : "border-gray-100 hover:border-blue-200 hover:shadow-md hover:shadow-blue-50 cursor-pointer"
              }`}
          >
            {/* Premium badge */}
            {doc.subscriptionRequired && (
              <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5">
                <Lock className="h-3 w-3 text-amber-500" />
                <span className="text-xs font-medium text-amber-600">Pro</span>
              </div>
            )}

            {/* Doctor image */}
            <div className="relative mx-auto mb-4 h-24 w-24 overflow-hidden rounded-full ring-2 ring-gray-100 group-hover:ring-blue-200 transition-all duration-200">
              <Image
                src={doc.image}
                alt={doc.specialist}
                fill
                className={`object-cover object-top transition-transform duration-300 ${
                  !doc.subscriptionRequired ? "group-hover:scale-105" : ""
                }`}
              />
              {/* Overlay for locked */}
              {doc.subscriptionRequired && (
                <div className="absolute inset-0 bg-white/30 backdrop-blur-[1px] rounded-full" />
              )}
            </div>

            {/* Specialty icon pill */}
            <div className="mb-2 flex justify-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                <Stethoscope className="h-3 w-3" strokeWidth={2} />
                {doc.specialist}
              </span>
            </div>

            {/* Description */}
            <p className="text-center text-xs text-gray-500 leading-relaxed line-clamp-2">
              {doc.description}
            </p>

            {/* CTA */}
            <div className="mt-4">
              {doc.subscriptionRequired ? (
                <div className="w-full rounded-xl border border-dashed border-gray-200 py-2 text-center text-xs text-gray-400">
                  Upgrade to consult
                </div>
              ) : (
                <div className="w-full rounded-xl bg-blue-600 py-2 text-center text-xs font-semibold text-white group-hover:bg-blue-700 transition-colors duration-150">
                  Consult now
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
