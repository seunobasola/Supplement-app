import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>
        <strong>Educational information only, not medical advice.</strong> Supplement-app does not diagnose
        conditions or promise results. Talk to a qualified healthcare professional before starting any
        supplement. <Link href="/medical-disclaimer">Read the medical disclaimer</Link>.
      </p>
      <p>
        <strong>Private by design.</strong> Your answers stay in this browser tab&rsquo;s memory. They are never
        sent anywhere or saved, and they disappear when you close or refresh the page.
      </p>
    </footer>
  );
}
