import { useEffect } from "react";

export function Seo({ title, description, image }: { title: string; description?: string; image?: string }) {
  useEffect(() => {
    document.title = title;
    const set = (name: string, content: string, property = false) => {
      const attr = property ? "property" : "name";
      let tag = document.head.querySelector(`meta[${attr}="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attr, name);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };
    if (description) {
      set("description", description);
      set("og:description", description, true);
    }
    set("og:title", title, true);
    if (image) set("og:image", image, true);
  }, [title, description, image]);
  return null;
}
