import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ApiError } from "@/lib/api-client";
import { catalogService } from "@/services/catalog-service";
import { DetailInteraction } from "./detail-interaction";
import { ProductCarousel } from "@/components/products/product-carousel";
import { ProductInfoAccordion } from "@/components/products/product-info-accordion";

const priceFormatter = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await catalogService.getProduct(id).catch((error: unknown) => {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }

    throw error;
  });

  return (
    <div className="bg-surface">
      <div className="mx-auto flex w-full max-w-[1632px] flex-col px-5 pb-20 pt-10 md:px-12 xl:px-16">
        <Link
          href="/tienda"
          className="inline-flex items-center gap-2 self-start font-label text-xs font-bold uppercase tracking-[0.12em] text-accent-stone transition hover:text-accent-warm"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a la tienda
        </Link>

        <div className="mt-10 grid items-start gap-12 lg:grid-cols-[500px_600px] lg:justify-center lg:gap-14 xl:gap-20">
          <ProductCarousel
            images={product.images.length ? product.images : [product.imageUrl]}
            name={product.name}
          />

          <section className="flex flex-col gap-6">
            <div className="space-y-3">
              <p className="font-label text-xs font-bold uppercase tracking-[0.16em] text-accent-warm">
                {product.category.slug === "perfumes"
                  ? "Perfumes de autor"
                  : product.scentProfile}
              </p>
              <h1 className="font-display text-5xl font-medium leading-tight text-primary">
                {product.name}
              </h1>
              <p className="text-2xl font-bold text-accent-warm">
                {priceFormatter.format(product.price)}
              </p>
              {product.size ? (
                <p className="font-label text-xs font-semibold uppercase tracking-[0.1em] text-on-surface-variant/70">
                  Presentación: {product.size}
                </p>
              ) : null}
            </div>

            <p className="text-base leading-[1.6] text-on-surface-variant">
              {product.description}
            </p>

            <ProductInfoAccordion
              notes={product.notes ?? undefined}
              usageInstructions={product.usageInstructions ?? undefined}
              ritual={product.ritual ?? undefined}
            />

            <DetailInteraction
              product={{
                id: product.id,
                name: product.name,
                price: product.price,
                imageUrl: product.imageUrl,
                scentProfile: product.scentProfile,
              }}
            />
          </section>
        </div>
      </div>
    </div>
  );
}
