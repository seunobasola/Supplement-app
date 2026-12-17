import '@fontsource/righteous/400.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/700.css';
import './globals.css';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

export const metadata = {
  title: { default: 'Supplement-app', template: '%s · Supplement-app' },
  description:
    'Supplement-app: answer a few questions and get a general, educational supplement routine. Your answers never leave your browser.',
};

export const viewport = {
  themeColor: '#0F172A',
};

export default function RootLayout({ children }) {
  return (
    // data-scroll-behavior: Next.js pauses our CSS smooth scrolling during page changes,
    // so a new page opens instantly at the right place.
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <div className="app">
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <Header />
          <main id="main" className="main">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
