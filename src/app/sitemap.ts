import type { MetadataRoute } from "next";
const routes=["","/features","/solutions","/pricing","/about","/security","/faq","/blog","/demo","/client","/consultant","/admin","/privacy","/terms","/eula","/cookies","/accessibility"];
export default function sitemap():MetadataRoute.Sitemap{return routes.map((route)=>({url:`https://www.therehabsync.com${route}`,lastModified:new Date()}));}
