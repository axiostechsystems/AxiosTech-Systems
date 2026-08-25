import { useEffect } from "react";
import { absoluteUrl, buildJsonLdGraph, seo } from "../data/seo";

function upsertMeta(
  attribute: "name" | "property",
  key: string,
  content: string
) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}

/**
 * Sincroniza title, meta tags e JSON-LD com src/data/seo.ts em runtime.
 * Complementa as tags estáticas do index.html para crawlers que executam JS.
 */
export function SeoHead() {
  useEffect(() => {
    document.title = seo.title;

    upsertMeta("name", "description", seo.description);
    upsertMeta("name", "keywords", seo.keywords.join(", "));
    upsertMeta("name", "author", seo.author);
    upsertMeta("name", "robots", "index, follow");
    upsertMeta("name", "geo.region", seo.geoRegion);
    upsertMeta("name", "geo.placename", seo.geoPlace);

    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:locale", seo.locale);
    upsertMeta("property", "og:title", seo.title);
    upsertMeta("property", "og:description", seo.description);
    upsertMeta("property", "og:url", absoluteUrl());
    upsertMeta("property", "og:site_name", seo.author);
    upsertMeta("property", "og:image", absoluteUrl(seo.ogImage));
    upsertMeta("property", "og:image:alt", seo.ogImageAlt);

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", seo.title);
    upsertMeta("name", "twitter:description", seo.description);
    upsertMeta("name", "twitter:image", absoluteUrl(seo.ogImage));
    upsertMeta("name", "twitter:image:alt", seo.ogImageAlt);

    upsertLink("canonical", absoluteUrl());

    const scriptId = "axiostech-jsonld";
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(buildJsonLdGraph());
  }, []);

  return null;
}
