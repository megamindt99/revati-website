/** Renders a translated string, turning "*word" into a gold accent and "~word" into a maroon/rani accent. */
export function Rich({ text, accent = "text-maroon-600" }: { text: string; accent?: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => {
        const sp = i > 0 ? " " : "";
        if (w.startsWith("*")) return <span key={i}>{sp}<span className="italic text-gold-gradient">{w.slice(1)}</span></span>;
        if (w.startsWith("~")) return <span key={i}>{sp}<span className={`italic ${accent}`}>{w.slice(1)}</span></span>;
        return <span key={i}>{sp + w}</span>;
      })}
    </>
  );
}
