import Link from "next/link";
export default function NotFound() { return <main className="not-found wrap"><p className="eyebrow">404</p><h1 className="display">Page not <em>found.</em></h1><p className="muted">The page you requested may have moved.</p><Link className="btn btn-coral" href="/">Return home</Link></main>; }
