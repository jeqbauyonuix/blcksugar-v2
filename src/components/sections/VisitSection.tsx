import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { directions, site } from "@/config/site";
import Button from "@/components/ui/Button";

export default function VisitSection() {
  return (
    <section
      id="visit"
      className="strip flex items-center"
      aria-labelledby="visit-title"
    >
      <div className="location flex items-center">
        <MapPin aria-hidden="true" />
        <div>
          <h2 id="visit-title">Your next coffee spot.</h2>
          <address className="not-italic">
            {site.address[0]},<br />
            {site.address[1]}.
          </address>
        </div>
      </div>
      <div className="actions flex items-center">
        <Button href={directions} icon={ArrowUpRight}>
          Get directions
        </Button>
        <Button href={site.facebook} icon={MessageCircle} light>
          Message us
        </Button>
      </div>
    </section>
  );
}
