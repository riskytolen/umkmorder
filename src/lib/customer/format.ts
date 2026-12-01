const numberFormat = new Intl.NumberFormat("id-ID");

export function rupiah(value: number) {
  return `Rp${numberFormat.format(Math.round(value))}`;
}

export function rupiahShort(value: number) {
  if (value >= 1_000_000) {
    return `Rp${(value / 1_000_000).toLocaleString("id-ID", {
      maximumFractionDigits: 1,
    })} jt`;
  }
  if (value >= 1_000) {
    return `Rp${numberFormat.format(Math.round(value / 1_000))} rb`;
  }
  return rupiah(value);
}

export function weightLabel(value: number) {
  return `${value.toLocaleString("id-ID", { maximumFractionDigits: 1 })} kg`;
}

export function clockShort(date: Date = new Date()) {
  return new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Jakarta",
  })
    .format(date)
    .replace(":", ".");
}

export function clockWib(date: Date = new Date()) {
  return `${clockShort(date)} WIB`;
}

export function shortTime(iso: string) {
  return new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Jakarta",
  })
    .format(new Date(iso))
    .replace(".", ":");
}

export function dateLabel(date: Date = new Date()) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(date);
}

export function shortDateLabel(date: Date = new Date()) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    timeZone: "Asia/Jakarta",
  }).format(date);
}

export function isoNow() {
  return new Date().toISOString();
}

export function todayInputValue() {
  const now = new Date();
  const offset = new Date(now.getTime() + 7 * 60 * 60 * 1000);
  return offset.toISOString().slice(0, 10);
}
