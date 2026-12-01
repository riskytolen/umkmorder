"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Camera, CircleAlert } from "lucide-react";
import { toast } from "sonner";
import { MobileHeader } from "./headers";
import { ServiceIcon } from "./badges";
import { CtaButton, FlowContent, StickyCta } from "./cta";
import { useOrder } from "@/providers/order-provider";
import { weightLabel } from "@/lib/customer/format";
import { cn } from "@/lib/utils";

const categories = [
  "Pesanan terlambat",
  "Barang rusak",
  "Suhu tidak sesuai",
  "Kurir sulit dihubungi",
  "Tarif tidak sesuai",
  "Lainnya",
];

export function ComplaintView({ id }: { id: string }) {
  const router = useRouter();
  const { orders, complainOrder } = useOrder();
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const order = orders.find((item) => item.id === id);

  if (!order) {
    return (
      <>
        <MobileHeader title="Ajukan Komplain" backHref="/riwayat" />
        <div className="px-4 py-12 text-center text-[12px] font-semibold">
          Pesanan tidak ditemukan.
          <div className="mt-3">
            <Link href="/riwayat" className="text-[11px] font-semibold text-brand-deep">
              Kembali ke riwayat
            </Link>
          </div>
        </div>
      </>
    );
  }

  const orderId = order.id;
  const valid = category !== "" && description.trim().length >= 10;

  function submit() {
    if (!valid) {
      toast.error("Lengkapi kategori dan deskripsi kendala");
      return;
    }
    complainOrder(orderId);
    toast.success("Komplain berhasil dikirim", {
      description: "Tim CS akan menghubungi Anda melalui WhatsApp.",
    });
    router.push(`/pesanan/${orderId}`);
  }

  return (
    <>
      <MobileHeader
        title="Ajukan Komplain"
        subtitle={`#${order.id}`}
        backHref={`/pesanan/${order.id}`}
      />

      <FlowContent>
        <section className="panel flex items-center gap-2.5 border border-line/70 p-3.5">
          <ServiceIcon service={order.service} size="sm" />
          <div className="min-w-0 flex-1">
            <b className="block truncate text-[11.5px] font-bold">{order.description}</b>
            <p className="mt-0.5 text-[9.5px] text-ink-muted">
              {order.service} · {weightLabel(order.weightKg)} · {order.createdLabel}
            </p>
          </div>
        </section>

        <section className="panel mt-3 border border-line/70 p-4">
          <h2 className="text-[12px] font-bold">
            Kategori kendala <span className="text-danger">*</span>
          </h2>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {categories.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={cn(
                    "min-h-[42px] rounded-[11px] border px-2.5 py-2 text-[10px] leading-tight font-semibold transition-colors",
                    active
                      ? "border-brand bg-brand-soft text-brand-dark"
                      : "border-line-strong bg-white text-ink-muted",
                  )}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </section>

        <section className="panel mt-3 border border-line/70 p-4">
          <h2 className="text-[12px] font-bold">
            Deskripsi masalah <span className="text-danger">*</span>
          </h2>
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            maxLength={400}
            rows={5}
            placeholder="Jelaskan kendala yang Anda alami, termasuk waktu dan kondisi barang."
            className="mt-2 w-full resize-none rounded-[12px] border border-line-strong bg-white px-3.5 py-3 text-[12px] leading-relaxed outline-none focus:border-brand focus:ring-2 focus:ring-brand/15"
          />
          <div className="mt-1 flex justify-between text-[9px] text-ink-muted">
            <span>Minimal 10 karakter.</span>
            <span>{description.length}/400</span>
          </div>
        </section>

        <section className="panel mt-3 border border-line/70 p-4">
          <h2 className="text-[12px] font-bold">Unggah foto (opsional)</h2>
          <button
            type="button"
            onClick={() =>
              toast.info("Unggah foto", {
                description: "Prototype: pemilih file belum diaktifkan.",
              })
            }
            className="mt-2.5 flex w-full flex-col items-center gap-1.5 rounded-[12px] border border-dashed border-line-strong bg-[#fbfdfc] py-5 text-ink-muted"
          >
            <Camera className="size-5" />
            <span className="text-[9.5px]">Ketuk untuk menambahkan foto</span>
            <span className="text-[8px] text-[#7a8783]">JPG/PNG maksimal 5 MB</span>
          </button>
        </section>

        <div className="mt-3 flex items-start gap-2 rounded-[12px] bg-warn-soft px-3 py-2.5 text-[9px] leading-relaxed text-[#8a6a22]">
          <CircleAlert className="mt-0.5 size-3 shrink-0" />
          Komplain ditindaklanjuti maksimal 1x24 jam pada hari kerja. Sertakan foto bukti
          untuk mempercepat proses.
        </div>
      </FlowContent>

      <StickyCta hint="Tim CS akan menghubungi via WhatsApp">
        <CtaButton type="button" onClick={submit} disabled={!valid}>
          Kirim Komplain
        </CtaButton>
      </StickyCta>
    </>
  );
}
