import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({
  items,
  light = false,
}: {
  items: { name: string; path: string }[];
  light?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className={`w-3.5 h-3.5 ${light ? "text-slate-400" : "text-slate-400"}`}
                />
              )}
              {isLast ? (
                <span className={light ? "text-white font-medium" : "text-navy-900 font-medium"}>
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className={
                    light
                      ? "text-slate-300 hover:text-white transition-colors"
                      : "text-slate-500 hover:text-maple-600 transition-colors"
                  }
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
