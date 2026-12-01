"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Star } from "lucide-react";
import { MobileHeader } from "./headers";
import { ServiceIcon } from "./badges";
import { CtaButton, FlowContent, StickyCta } from "./cta";
import { useOrder } from "@/providers/order-provider";
import { weightLabel } from "@/lib/customer/format";
import { cn } from "@/lib/utils";

const ratingLabel = ["", "Sangat buruk", "Kurang", "Cukup", "Puas", "Sangat puas"];

const tags = ["Tepat waktu", "Kurir ramah", "Barang aman", "Suhu terjaga", "Kemasan rapi"];

export function RatingView({ id }: { id: string }) {
  const router = useRouter();
  const { orders, rateOrder } = useOrder();
  const [rating, setRating] = useState(5);
  const [selected, setSelected] = useState<string[]>([]);
  const [comment, setComment] = useState("");

  const order = orders.find((item) => item.id === id);

  if (!order) {
    return (
      <>
        <MobileHeader title="Beri Penilaian" backHref="/riwayat" />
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

  function toggleTag(tag: string) {
    setSelected((current) =>
      current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag],
    );
  }

  return (
    <>
      <MobileHeader
        title="Beri Penilaian"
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

        <section className="panel mt-3 border border-line/70 p-5 text-center">
          <h2 className="text-[13px] font-bold">Bagaimana pengalaman Anda?</h2>
          <p className="mt-1 text-[10px] text-ink-muted">
            Penilaian membantu kami menjaga kualitas cold chain.
          </p>

          <div className="mt-4 flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setRating(value)}
                aria-label={`${value} bintang`}
                aria-pressed={rating === value}
                className="grid size-10 place-items-center rounded-full transition-transform active:scale-90"
              >
                <Star
                  className={cn(
                    "size-8 transition-colors",
                    value <= rating
                      ? "fill-[#f5a524] text-[#f5a524]"
                      : "fill-transparent text-[#dbe5e1]",
                  )}
                  strokeWidth={1.6}
                />
              </button>
            ))}
          </div>
          <b className="mt-2 block text-[11px] font-semibold text-[#a87313]">
            {ratingLabel[rating]}
          </b>
        </section>

        <section className="panel mt-3 border border-line/70 p-4">
          <h2 className="text-[12px] font-bold">Apa yang paling memuaskan?</h2>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {tags.map((tag) => {
              const active = selected.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={cn(
                    "h-8 rounded-full border px-3 text-[10px] font-semibold transition-colors",
                    active
                      ? "border-brand bg-brand-soft text-brand-dark"
                      : "border-line-strong bg-white text-ink-muted",
                  )}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </section>

        <section className="panel mt-3 border border-line/70 p-4">
          <h2 className="text-[12px] font-bold">Komentar (opsional)</h2>
          <textarea
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            maxLength={240}
            rows={4}
            placeholder="Ceritakan pengalaman pengiriman Anda..."
            className="mt-2 w-full resize-none rounded-[12px] border border-line-strong bg-white px-3.5 py-3 text-[12px] leading-relaxed outline-none focus:border-brand focus:ring-2 focus:ring-brand/15"
          />
          <div className="mt-1 text-right text-[9px] text-ink-muted">{comment.length}/240</div>
        </section>
      </FlowContent>

      <StickyCta>
        <CtaButton
          type="button"
          onClick={() => {
            rateOrder(order.id, rating);
            router.push("/riwayat");
          }}
        >
          Kirim Penilaian
        </CtaButton>
      </StickyCta>
    </>
  );
}
