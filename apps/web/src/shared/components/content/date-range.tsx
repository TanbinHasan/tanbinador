const MONTH_YEAR = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const FULL_DATE = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "UTC",
});

const ONGOING_LABEL = "Present";

export function MonthYear({ date }: Readonly<{ date: string }>) {
  return <time dateTime={date}>{MONTH_YEAR.format(new Date(date))}</time>;
}

export function FullDate({ date }: Readonly<{ date: string }>) {
  return <time dateTime={date}>{FULL_DATE.format(new Date(date))}</time>;
}

export function DateRange({
  start,
  end,
}: Readonly<{ start: string; end: string | null }>) {
  return (
    <>
      <MonthYear date={start} />
      {" - "}
      {end ? <MonthYear date={end} /> : ONGOING_LABEL}
    </>
  );
}
