export function setSEO({
  title,
  description,
  url,
  image,
}: {
  title: string;
  description: string;
  url?: string;
  image?: string;
}) {
  document.title = title;

  const setMeta = (name: string, content: string) => {
    let tag = document.querySelector(`meta[name="${name}"]`);
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute("name", name);
      document.head.appendChild(tag);
    }
    tag.setAttribute("content", content);
  };

  setMeta("description", description);

  // Open Graph
  const og = (property: string, content: string) => {
    let tag = document.querySelector(`meta[property="${property}"]`);
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute("property", property);
      document.head.appendChild(tag);
    }
    tag.setAttribute("content", content);
  };

  og("og:title", title);
  og("og:description", description);
  if (image) og("og:image", image);
  if (url) og("og:url", url);

  og("og:type", "website");
}