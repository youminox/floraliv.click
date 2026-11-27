import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BuyLink from "@/components/BuyLink";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="wrap py-32 text-center">
        <p className="eyebrow mx-auto">404</p>
        <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">
          Página no encontrada / Page Not Found
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-[var(--muted)]">
          La guía que buscas cambió de dirección o puedes ir directamente al
          inicio en español (/es/) o inglés (/en/).
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/es/" className="btn btn-ghost">
            Ir a Inicio (Español)
          </Link>
          <Link href="/en/" className="btn btn-ghost">
            Go to Home (English)
          </Link>
          <BuyLink source="404" className="btn btn-buy shine">
            Comprar Flora Liv en Tienda Oficial →
          </BuyLink>
        </div>
      </main>
      <Footer />
    </>
  );
}
