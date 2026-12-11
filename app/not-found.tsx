import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteFrame } from "@/components/SiteFrame";

export default function NotFound() {
  return (
    <SiteFrame>
      <div className="container-wide not-found">
        <p className="kicker ornate">404 · Page not found</p>
        <h1>
          This path has
          <br />
          <em>no flowers yet.</em>
        </h1>
        <p>The page you’re looking for may have moved. Let’s take you somewhere a little more in bloom.</p>
        <Link className="button button-burgundy" href="/">
          Return home <ArrowRight size={15} />
        </Link>
      </div>
    </SiteFrame>
  );
}
