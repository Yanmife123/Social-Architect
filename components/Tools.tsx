import { coreDomains, stack } from "@/lib/data";

export default function Tools() {
  return (
    <section id="toolkit" className="border-y border-line bg-surface py-14 lg:py-20">
      <div className="wrap grid gap-8 lg:grid-cols-[0.8fr_1.6fr] lg:gap-16">
        <h2 className="section-title">Tools &amp; skills</h2>
        <div>
          <ul aria-label="Core skills" className="flex flex-wrap gap-2">
            {coreDomains.map((domain) => (
              <li key={domain} className="rounded-full border border-line bg-canvas px-3 py-1 text-sm text-muted">{domain}</li>
            ))}
          </ul>
          <ul aria-label="Software" className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stack.map((tool) => (
              <li key={tool.name} className="rounded-xl bg-tint p-3 text-sm">
                <span className="font-semibold">{tool.name}</span>
                <span className="mt-0.5 block text-xs text-muted">{tool.tag}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
