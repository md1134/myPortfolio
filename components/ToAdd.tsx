/** Reminders for missing content. Visible with `npm run dev`, never in production. */
export function ToAdd({ items }: { items: string[] }) {
  if (process.env.NODE_ENV === "production" || items.length === 0) return null;
  return (
    <aside className="border-accent my-8 rounded-md border border-dashed p-5 text-base">
      <p className="font-semibold">To add before launch (only you can see this)</p>
      <ul className="text-soft mt-2 list-disc pl-5">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </aside>
  );
}
