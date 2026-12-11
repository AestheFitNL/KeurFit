
export const SLOT_MINUTES = 15;

export const datePattern = /^\d{4}-\d{2}-\d{2}$/;

export const timePattern =
  /^([01]\d|2[0-3]):(00|15|30|45)$/;

export function validDate(value) {
  if (
    typeof value !== "string" ||
    !datePattern.test(value)
  ) {
    return false;
  }

  const d = new Date(`${value}T12:00:00Z`);

  return (
    !Number.isNaN(d.getTime()) &&
    d.toISOString().slice(0, 10) === value
  );
}

export function validTime(value) {
  return (
    typeof value === "string" &&
    timePattern.test(value)
  );
}

export function slotId(date, time) {
  return `${date}_${time.replace(":", "")}`;
}

export function nlNow() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Amsterdam",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(new Date())
      .filter((x) => x.type !== "literal")
      .map((x) => [x.type, x.value])
  );

  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    time: `${parts.hour}:${parts.minute}`,
  };
}

export function isFutureSlot(date, time) {
  const now = nlNow();

  return (
    date > now.date ||
    (date === now.date && time > now.time)
  );
}

export function timesInBlock(start, end) {
  if (
    !validTime(start) ||
    !(
      typeof end === "string" &&
      /^([01]\d|2[0-3]):(00|15|30|45)$|^24:00$/.test(
        end
      )
    )
  ) {
    return [];
  }

  const minutes = (value) =>
    Number(value.slice(0, 2)) * 60 +
    Number(value.slice(3));

  const a = minutes(start);
  const b = minutes(end);

  if (b <= a) {
    return [];
  }

  const out = [];

  for (
    let m = a;
    m + SLOT_MINUTES <= b;
    m += SLOT_MINUTES
  ) {
    out.push(
      `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(
        m % 60
      ).padStart(2, "0")}`
    );
  }

  return out;
}
