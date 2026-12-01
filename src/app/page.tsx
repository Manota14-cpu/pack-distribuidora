import Hero from "@/components/Hero";
import EspecialFiestas from "@/components/navidad/EspecialFiestas";
import { esNavidad } from "@/lib/temporada";
import Beneficios from "@/components/Beneficios";
import HerramientasTeaser from "@/components/HerramientasTeaser";
import Wholesale from "@/components/Wholesale";
import Newsletter from "@/components/Newsletter";
import { STORE_INFO } from "@/lib/content";
import { getCatalogoSeguro } from "@/lib/catalogo-server";
import { CategoriasHome, DestacadosHome, productosParaHero } from "@/components/tienda/SeccionesHome";

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: "Pack Distribuidora",
  description:
    "Vasos, platos, cubiertos, envases, bolsas y film descartables para hogar, comercio y eventos.",
  url: "https://packdistribuidora.com.ar",
  logo: "https://packdistribuidora.com.ar/logos/pack.png",
  image: "https://packdistribuidora.com.ar/logos/pack.png",
  sameAs: [STORE_INFO.whatsapp],
  priceRange: "$$",
  areaServed: "AR",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Dopazo 99",
    addressLocality: "Rafaela",
    addressRegion: "Santa Fe",
    addressCountry: "AR",
  },
  makesOffer: {
    "@type": "Offer",
    itemOffered: {
      "@type": "Product",
      name: "Productos descartables para gastronomía",
    },
  },
};

// Los destacados y las categorías salen del catálogo de Visual App.
export const revalidate = 60;

export default async function Home() {
  const catalogo = await getCatalogoSeguro();
  const enBanner = catalogo ? productosParaHero(catalogo) : [];
  // La página se rehace cada minuto (revalidate), así que la temporada se prende y apaga sola.
  const navidad = esNavidad();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <Hero productos={enBanner} cantidad={catalogo?.productos.length ?? 0} navidad={navidad} />
      <Beneficios />
      {navidad && <EspecialFiestas />}
      {catalogo && <CategoriasHome catalogo={catalogo} />}
      {catalogo && <DestacadosHome catalogo={catalogo} excluir={enBanner.map((p) => p.id)} />}
      <HerramientasTeaser />
      <Wholesale />
      <Newsletter />
    </>
  );
}
