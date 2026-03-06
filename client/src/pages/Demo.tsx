import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function Demo() {
  return (
    <div className="demo-page">
      <Link
        href="/"
        data-testid="link-back-home"
        className="demo-back-btn"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="hidden sm:inline">Back</span>
      </Link>
      <iframe
        src="/demo.html?mode=demo"
        className="demo-iframe"
        title="SkipSip Interactive Demo"
        data-testid="demo-iframe"
      />
    </div>
  );
}
