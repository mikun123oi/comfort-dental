import type {MetadataRoute} from "next";
export default function sitemap():MetadataRoute.Sitemap{const base=process.env.NEXT_PUBLIC_SITE_URL||"https://example.com";return ["","/about","/services","/locator","/pricing","/faq","/contact","/blog"].map(path=>({url:`${base}${path}`,lastModified:new Date(),changeFrequency:"weekly",priority:path===""?1:.7}))}
