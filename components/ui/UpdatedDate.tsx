/** "Last updated 1 January 2027", in Indian time. Shows nothing when the date is unknown. */
export default function UpdatedDate({ date, className = "text-sm text-gray-600" }: { date?: string; className?: string }) {
  if (!date) return null;
  const text = new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
  return <p className={className}>Last updated <time dateTime={date}>{text}</time></p>;
}
