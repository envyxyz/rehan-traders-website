import Link from "next/link"

import { Icon } from "@/components/icon"
import { ArrowRight } from "@/components/icons"
import { brandPage } from "@/content"

/** A row of links to brand pages, Apple (the iPhone page) last. On brand pages and under a repair. */
export function BrandLinks({ items }: { items: readonly { slug: string; name: string }[] }) {
  return (
    <ul className="mt-2 flex flex-wrap gap-x-6">
      {[...items.map((b) => ({ slug: b.slug, name: b.name })), { slug: "iphone", name: brandPage.apple }].map((b) => (
        <li key={b.slug}>
          <Link href={`/repairs/${b.slug}`} className="flex min-h-11 items-center gap-1.5 py-2 text-body-sm text-ink underline-offset-4 hover:underline">
            {b.name}
            <Icon icon={ArrowRight} size="sm" className="shrink-0" />
          </Link>
        </li>
      ))}
    </ul>
  )
}
