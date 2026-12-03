import {
  ArrowRight,
  ArrowUpRight,
  Headphones,
  PackageCheck,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import useProducts from "./hooks/useProducts";

import ProductGrid from "./components/products/ProductGrid";

function App() {
  const { products, loading, error, refetch } = useProducts();

  return (
    <div className="store-app">
      {/* ANNOUNCEMENT BAR */}
      <div className="announcement-bar">
        <Sparkles size={14} />
        <span>Discover something new. Your next favorite is waiting.</span>
        <ArrowRight size={14} />
      </div>

      {/* NAVIGATION */}
      <header className="store-header">
        <a href="#" className="store-logo">
          <span className="store-logo-icon">N</span>
          <span>
            NOVA<span className="logo-accent">.</span>
          </span>
        </a>

        <nav className="main-navigation">
          <a className="nav-active" href="#home">
            Home
          </a>

          <a href="#products">Shop</a>

          <a href="#benefits">Why Nova</a>
        </nav>

        <a href="#products" className="header-shop-button">
          Explore Store
          <ArrowUpRight size={16} />
        </a>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="hero-section" id="home">
          <div className="hero-content">
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-dot" />
              YOUR EVERYDAY SHOPPING DESTINATION
            </div>

            <h1>
              Find your
              <br />
              next <span>favorite.</span>
            </h1>

            <p className="hero-description">
              Explore a thoughtfully selected collection of everyday essentials,
              modern accessories, and products worth discovering.
            </p>

            <div className="hero-actions">
              <a href="#products" className="hero-primary-button">
                Explore Collection
                <ArrowRight size={18} />
              </a>

              <span className="hero-product-count">
                {loading
                  ? "Discovering products..."
                  : `${products.length}+ Products`}
              </span>
            </div>

            <div className="hero-social-proof">
              <div className="hero-avatar-stack">
                <span>N</span>
                <span>S</span>
                <span>A</span>
              </div>

              <div>
                <strong>Simple. Modern. Convenient.</strong>
                <span>A better way to explore products.</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />

            <div className="hero-visual-card">
              <div className="hero-visual-top">
                <span>THE NOVA EDIT</span>
                <Sparkles size={17} />
              </div>

              <div className="hero-visual-center">
                <div className="hero-product-symbol">
                  <PackageCheck size={55} strokeWidth={1.2} />
                </div>

                <span>DISCOVER MORE</span>
                <h2>
                  Good finds.
                  <br />
                  Great choices.
                </h2>
              </div>

              <div className="hero-visual-bottom">
                <span>CURATED COLLECTION</span>
                <ArrowUpRight size={20} />
              </div>
            </div>

            <div className="floating-label floating-label-top">
              <Sparkles size={15} />
              New discoveries
            </div>

            <div className="floating-label floating-label-bottom">
              <ShieldCheck size={16} />
              Easy browsing
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="benefits-section" id="benefits">
          <article className="benefit-item">
            <div className="benefit-icon">
              <PackageCheck size={21} />
            </div>

            <div>
              <strong>Curated Products</strong>
              <span>Explore a variety of products.</span>
            </div>
          </article>

          <article className="benefit-item">
            <div className="benefit-icon">
              <ShieldCheck size={21} />
            </div>

            <div>
              <strong>Simple Experience</strong>
              <span>Easy and convenient browsing.</span>
            </div>
          </article>

          <article className="benefit-item">
            <div className="benefit-icon">
              <Headphones size={21} />
            </div>

            <div>
              <strong>Customer Focused</strong>
              <span>Designed around your needs.</span>
            </div>
          </article>
        </section>

        {/* PRODUCT CATALOG */}
        <section className="products-section" id="products">
          <div className="products-heading">
            <div>
              <p className="section-eyebrow">OUR COLLECTION</p>

              <h2>
                Explore our <span>products.</span>
              </h2>

              <p className="section-description">
                Find something that fits your style and everyday needs.
              </p>
            </div>

            <div className="catalog-count">
              <span className="catalog-status-dot" />

              {loading
                ? "Loading catalog"
                : error
                  ? "Catalog unavailable"
                  : `${products.length} Products`}
            </div>
          </div>

          <div className="catalog-divider" />

          <div className="product-grid-heading">
            <span>ALL PRODUCTS</span>
            <span>POWERED BY FAKESTORE API</span>
          </div>

          <ProductGrid
            products={products}
            loading={loading}
            error={error}
            onRetry={refetch}
          />
        </section>
      </main>

      {/* FOOTER */}
      <footer className="store-footer">
        <a href="#" className="store-logo footer-logo">
          <span className="store-logo-icon">N</span>
          <span>
            NOVA<span className="logo-accent">.</span>
          </span>
        </a>

        <p>A modern shopping experience built with React.js.</p>

        <span>© {new Date().getFullYear()} NOVA MARKET. Demo Store.</span>
      </footer>
    </div>
  );
}

export default App;
