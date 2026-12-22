import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { BookButton } from "@/components/book-button"
import { BrandLinks } from "@/components/brand-links"
import { BrandPage } from "@/components/brand-page"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { CtaBand } from "@/components/cta-band"
import { Icon, WhatsAppIcon } from "@/components/icon"
import { Img } from "@/components/img"
import { ArrowRight, repairIcons } from "@/components/icons"
import { JsonLd } from "@/components/json-ld"
import { Container, Section } from "@/components/layout"
import { Points } from "@/components/points"
import { PriceLine } from "@/components/price-line"
import { ReviewCard } from "@/components/review-card"
import { ServiceCard } from "@/components/service-card"
import { Heading, Linked, Text } from "@/components/typography"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { actions, breadcrumbs, guidesPage, nav, repairsPage, site } from "@/content"
import { brands, guides, reviews, services } from "@/content-large"
import { faqSchema, serviceSchema, storeSchema } from "@/lib/schema"
import { pageMeta } from "@/lib/page-meta"
import { cn } from "@/lib/utils"

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return [...services, ...brands].map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)
  const brand = brands.find((b) => b.slug === slug)
  if (brand) return pageMeta({ title: brand.seo.title, description: brand.seo.description, path: `/repairs/${brand.slug}` })
  if (!service) return {}

  return pageMeta({ title: service.seo.title, description: service.seo.description, path: `/repairs/${service.slug}` })
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)
  const brand = brands.find((b) => b.slug === slug)
  if (brand) return <BrandPage brand={brand} />
  if (!service) notFound()

  const relatedServices = services.filter((s) => service.related.includes(s.slug))
  const proof = reviews.items.filter((r) => service.proof?.includes(r.author))
  const forThis = guides.filter((g) => g.services.includes(service.slug))
  const forBrands = brands.filter((b) => b.repairs.includes(service.slug))
  const a = repairsPage.answers
  const actionsRow = (from: string) => (
    <div className="flex flex-wrap items-center gap-3">
      <BookButton service={service.slug} size="lg" arrow>
        {actions.bookRepair}
      </BookButton>
      <Button asChild size="lg" variant="whatsapp">
        <a href={site.whatsapp.withText(repairsPage.whatsapp(service.title))} target="_blank" rel="noopener noreferrer" data-track="whatsapp" data-track-from={from} aria-label={actions.whatsappLabel}>
          <WhatsAppIcon />
          {actions.whatsapp}
        </a>
      </Button>
      <Button asChild size="lg" variant="line">
        <a href={site.phone.href} data-track="call" data-track-from={from}>
          {nav.call}
        </a>
      </Button>
    </div>
  )

  return (
    <>
      <JsonLd data={serviceSchema(service)} />
      <JsonLd data={storeSchema} />
      {service.faq.length > 0 && <JsonLd data={faqSchema(service.faq)} />}
      <Section first className="flex flex-col justify-center">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* The breadcrumb sits with the heading: in the column, so it stays on top of it when the photo makes the row taller. */}
            <div className="lg:col-span-7">
              <Breadcrumbs
                items={[
                  { label: breadcrumbs.repairs, href: "/repairs" },
                  { label: service.title },
                ]}
                className="mb-3"
              />
              <Heading as="h1" size="display-xl" rule>
                {service.h1 ?? service.title}
              </Heading>
              <Text tone="muted" size="body-md" className="mt-4 max-w-xl">
                {service.short}
              </Text>
              <Text size="body-md" tone="ink" className="mt-4 max-w-xl">
                {service.intro}
              </Text>
              <PriceLine priceFrom={service.priceFrom} className="mt-6" />
              <div className="mt-8">{actionsRow("repair")}</div>
            </div>

            <div className="lg:col-span-5">
              {/* A real photo from the desk, with the repair's icon on it. */}
              <div className="relative">
                <Img name={service.image} priority sizes="(min-width: 1024px) 480px, calc(100vw - 2rem)" className="aspect-4/3 w-full rounded-xl" />
                <span aria-hidden className="absolute top-3 left-3 grid size-12 place-items-center rounded-lg bg-card">
                  <Icon icon={repairIcons[service.slug]} size="xl" className="text-signal" />
                </span>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* The six questions, in the order a customer asks them, then the action. */}
      <Section tone="panel">
        <Container className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Heading as="h2">{repairsPage.answersTitle}</Heading>
          </div>
          <div className="lg:col-span-7">
            <Points
              items={[
                { title: a.model, text: service.answers.model },
                {
                  title: a.what,
                  text: (
                    <>
                      {service.long}
                      <span className="mt-3 flex flex-wrap gap-2">
                        {service.faults.map((fault) => (
                          <span key={fault} className="inline-flex items-center rounded-pill border border-hairline bg-card px-3.5 py-1.5 font-display text-body-sm font-semibold text-ink">
                            {fault}
                          </span>
                        ))}
                      </span>
                    </>
                  ),
                },
                { title: a.time, text: service.answers.time },
                { title: a.price, text: <Linked link={a.priceLink}>{a.priceText}</Linked> },
                { title: a.warranty, text: a.warrantyText },
                {
                  title: a.next,
                  text: (
                    <>
                      {a.nextText}{" "}
                      <Link href="/courier" className="text-ink underline underline-offset-4">
                        {a.courier}
                      </Link>
                    </>
                  ),
                },
              ]}
            />
            <div className="mt-7">{actionsRow("repair-answers")}</div>
          </div>
        </Container>
      </Section>

      {/* The long read: what is repaired, the signs, what to do first, how the bench decides. */}
      <Section>
        <Container>
          <article className="max-w-3xl">
            {service.detail.map((d, n) => (
              <section key={d.h} className={n ? "mt-12" : undefined}>
                <Heading as="h2" size="title-lg">
                  {d.h}
                </Heading>
                {d.p.map((para, i) => (
                  <Text key={i} className="mt-3">
                    {/* The link goes on the first paragraph that holds its phrase. */}
                    {i === d.p.findIndex((x) => d.link && x.includes(d.link.phrase)) ? <Linked link={d.link}>{para}</Linked> : para}
                  </Text>
                ))}
                {d.list && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-body-md text-body marker:text-steel">
                    {d.list.map((item) => (
                      <li key={item} className="pl-1">
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            {forBrands.length > 0 && (
              <section className="mt-12">
                <Heading as="h2" size="title-lg">
                  {repairsPage.byBrandTitle}
                </Heading>
                <BrandLinks items={forBrands} />
              </section>
            )}
          </article>
        </Container>
      </Section>

      {/* How it works */}
      <Section tone="panel">
        <Container className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className={service.detailPhoto ? "lg:col-span-8" : "lg:col-span-12"}>
            <Heading as="h2">{service.howItWorksTitle ?? repairsPage.howItWorks}</Heading>
            <ol className={cn("mt-10 grid gap-6 sm:grid-cols-2", !service.detailPhoto && "lg:grid-cols-4")}>
              {service.howItWorks.map((st) => (
                <li key={st.step} className="rounded-xl border border-hairline bg-card p-6">
                  <span aria-hidden className="block font-display text-display-md text-signal tabular-nums">
                    {st.step}
                  </span>
                  <h3 className="mt-3 font-display text-title-md text-ink">{st.title}</h3>
                  <Text tone="muted" className="mt-2">
                    {st.text}
                  </Text>
                </li>
              ))}
            </ol>
          </div>
          {service.detailPhoto && (
            <div className="lg:col-span-4 lg:pt-20">
              <Img name={service.detailPhoto} sizes="(min-width: 1024px) 380px, calc(100vw - 2rem)" className="aspect-4/3 w-full rounded-xl" />
            </div>
          )}
        </Container>
      </Section>

      {proof.length > 0 && (
        <Section>
          <Container>
            <Heading as="h2" size="display-md" className="sm:text-display-lg">
              {repairsPage.proofTitle}
            </Heading>
            <ul className="mt-8 grid gap-4 lg:grid-cols-3">
              {proof.map((r) => (
                <li key={r.author}>
                  <ReviewCard review={r} />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      {/* FAQ */}
      {service.faq.length > 0 && (
        <Section tone="panel">
          <Container className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Heading as="h2">{repairsPage.faqTitle}</Heading>
              <Text tone="muted" className="mt-3">
                {repairsPage.bookLede}
              </Text>
              {/* Repair page and guides link both ways: the guide answers the search, this page takes the booking. */}
              {forThis.length > 0 && (
                <>
                  <h3 className="mt-8 font-display text-title-md text-ink">{guidesPage.forRepair}</h3>
                  <ul className="mt-2">
                    {forThis.map((g) => (
                      <li key={g.slug}>
                        <Link href={`/guides/${g.slug}`} className="flex min-h-11 items-center gap-1.5 py-2 text-body-sm text-ink underline-offset-4 hover:underline">
                          {g.title}
                          <Icon icon={ArrowRight} size="sm" className="shrink-0" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
            <div className="lg:col-span-7">
              <Accordion className="border-t border-hairline">
                {service.faq.map((f) => (
                  <AccordionItem key={f.q}>
                    <AccordionTrigger>{f.q}</AccordionTrigger>
                    <AccordionContent>{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </Container>
        </Section>
      )}

      {/* Related repairs */}
      {relatedServices.length > 0 && (
        <Section>
          <Container>
            <div className="flex items-end justify-between gap-4">
              <Heading as="h2" size="display-md" className="min-w-0 sm:text-display-lg">
                {repairsPage.relatedTitle}
              </Heading>
              <Link
                href="/repairs"
                className="inline-flex min-h-11 items-center gap-1.5 font-display text-button whitespace-nowrap text-ink underline-offset-4 hover:underline"
              >
                {actions.allRepairs}
                <Icon icon={ArrowRight} size="sm" />
              </Link>
            </div>

            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {relatedServices.map((rel) => (
                <li key={rel.slug}>
                  <ServiceCard service={rel} />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      <CtaBand title={repairsPage.ctaTitle} />
    </>
  )
}
