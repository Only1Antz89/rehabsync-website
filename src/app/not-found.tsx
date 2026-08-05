import Link from "next/link";
import { MarketingFooter, MarketingHeader } from "./components/MarketingShell";
export default function NotFound(){return <main><MarketingHeader /><section className="not-found" id="main-content"><span>404</span><h1>This page has wandered off the rehab plan.</h1><p>Let’s get it back to a sensible next step.</p><Link className="button" href="/">Return home</Link></section><MarketingFooter /></main>;}
