import { SITE_URL, absoluteUrl } from "./site-config";

type PageSeoInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
};

const DEFAULT_IMAGE = "/naya-saal-naya-bawaal.png";

export function pageSeo({ title, description, path, image = DEFAULT_IMAGE }: PageSeoInput) {
  const canonical = absoluteUrl(path);
  const imageUrl = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical },
      { property: "og:site_name", content: "Never Ending Films" },
      { property: "og:image", content: imageUrl },
      { property: "og:image:alt", content: "Never Ending Films — official release artwork" },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: imageUrl },
    ],
    links: [{ rel: "canonical", href: canonical }],
  };
}
