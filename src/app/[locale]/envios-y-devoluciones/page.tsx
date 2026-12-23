import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import {
  SITE_URL,
  LEGAL_OWNER,
  LEGAL_LOCATION,
  LEGAL_EMAIL,
  product,
  type Locale,
} from "@/lib/content";

export function generateStaticParams() {
  return [{ locale: "es" }, { locale: "en" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  return {
    title: isEn
      ? "Shipping, Delivery & Returns in 6 Countries | floraliv.click"
      : "Envíos y Devoluciones en los 6 Países | floraliv.click",
    description: isEn
      ? "How shipping, payment, and returns work when buying Flora Liv on the official FuXion store in the USA, Peru, Colombia, Mexico, Ecuador, and Guatemala."
      : "Cómo funcionan los envíos, pagos y garantías al comprar Flora Liv en la tienda oficial FuXion en Perú, Colombia, Estados Unidos, México, Ecuador y Guatemala.",
    alternates: {
      canonical: `${SITE_URL}/${isEn ? "en" : "es"}/envios-y-devoluciones/`,
    },
  };
}

export default async function EnviosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "en" ? "en" : "es";
  const isEn = locale === "en";

  return (
    <SimplePage
      locale={locale}
      title={
        isEn
          ? "Shipping & Returns Across the 6 Official Countries"
          : "Envíos y devoluciones en los 6 países oficiales"
      }
      crumb={isEn ? "Shipping & Returns" : "Envíos y devoluciones"}
      href={`/${locale}/envios-y-devoluciones/`}
      intro={
        isEn
          ? "All orders are fulfilled and shipped directly by FuXion from its official logistics centers in each country."
          : "Todos los pedidos son procesados, facturados y despachados directamente por FuXion desde sus almacenes oficiales en cada país."
      }
    >
      <h2>{isEn ? "1. Official Fulfillment in 6 Countries" : "1. Despacho oficial en 6 países"}</h2>
      <p>
        {isEn
          ? "When you click any purchase link on floraliv.click, you buy directly from the official FuXion online store of authorized distributor CARLOS EDEN LINGAN BORJA:"
          : "Al hacer clic en cualquier botón de compra en floraliv.click, realizas tu pedido directamente en la tienda oficial FuXion del distribuidor autorizado CARLOS EDEN LINGAN BORJA:"}
      </p>
      <ul>
        {product.countries.map((c) => (
          <li key={c.code}>
            <strong>
              {c.flag} {isEn ? c.nameEn : c.name}:
            </strong>{" "}
            {c.formattedPrice} ({c.presentation}) —{" "}
            <a href={c.shopUrl} target="_blank" rel="sponsored noopener">
              {c.shopUrl}
            </a>
          </li>
        ))}
      </ul>

      <h2>{isEn ? "2. Shipping Costs & Delivery Times" : "2. Costos y plazos de envío"}</h2>
      <p>
        {isEn
          ? "Shipping rates and estimated delivery dates are calculated automatically at checkout on carlos-lingan.site.fuxion.com based on your exact city and address."
          : "El costo de envío y el plazo estimado se calculan automáticamente en el checkout de carlos-lingan.site.fuxion.com según tu ciudad y dirección exacta."}
      </p>

      <h2>{isEn ? "3. Distributor Support" : "3. Soporte del distribuidor"}</h2>
      <p>
        {isEn ? (
          <>
            For assistance with your order, contact <strong>{LEGAL_OWNER}</strong> ({LEGAL_LOCATION}
            ) at <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>.
          </>
        ) : (
          <>
            Si necesitas asistencia con tu pedido, puedes escribir directamente a{" "}
            <strong>{LEGAL_OWNER}</strong> ({LEGAL_LOCATION}) al correo{" "}
            <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>.
          </>
        )}
      </p>
    </SimplePage>
  );
}
