const recipient = "work.zikrullah@gmail.com";

export default function EmailFallback({ fields }: { fields: Record<string, string> }) {
  const subject = fields.projectType ? "Project quote request" : "Portfolio inquiry";
  const body = Object.entries(fields)
    .filter(([, value]) => value.trim())
    .map(([key, value]) => `${key === "projectType" ? "Project type" : key}: ${value}`)
    .join("\r\n");

  return (
    <p role="alert" className="text-center text-sm text-red-700 dark:text-red-400">
      Your message wasn&apos;t sent. Try again or{" "}
      <a
        className="font-semibold underline"
        href={`mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}
      >
        open a draft to {recipient}
      </a>{" "}
      and send it from your email app.
    </p>
  );
}
