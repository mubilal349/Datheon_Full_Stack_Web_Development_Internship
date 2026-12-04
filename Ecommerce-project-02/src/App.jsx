import { useMemo, useState } from "react";

import {
  ArrowRight,
  ArrowUpRight,
  Headphones,
  PackageCheck,
  Search,
  ShieldCheck,
  ShieldUser,
  Sparkles,
  Menu,
  X,
  ArrowLeft,
  Star,
} from "lucide-react";

import useProducts from "./hooks/useProducts";

import ProductGrid from "./components/products/ProductGrid";
import CategoryFilter from "./components/products/CategoryFilter";
import SearchBar from "./components/products/SearchBar";
import ProductSort from "./components/products/ProductSort";

import ThemeToggle from "./components/layout/ThemeToggle";
import BackToTop from "./components/BackToTop";

import CartButton from "./components/cart/CartButton";
import CartDrawer from "./components/cart/CartDrawer";

import OrderHistory from "./components/orders/OrderHistory";

import { filterAndSortProducts } from "./utils/productHelpers";

import WhyNova from "./pages/WhyNova";

function App() {
  const { products, loading, error, refetch } = useProducts();

  // Product discovery states
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("featured");

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [activePage, setActivePage] = useState("shop");

  const [selectedHeroProduct, setSelectedHeroProduct] = useState(null);

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return filterAndSortProducts(products, {
      category: selectedCategory,
      search: searchTerm,
      sort: sortOption,
    });
  }, [products, selectedCategory, searchTerm, sortOption]);

  // Check active filters
  const hasActiveFilters =
    selectedCategory !== "all" ||
    searchTerm.trim() !== "" ||
    sortOption !== "featured";

  // Reset search and filters
  function handleClearFilters() {
    setSelectedCategory("all");
    setSearchTerm("");
    setSortOption("featured");
  }

  return (
    <div className="store-app">
      {/* ANNOUNCEMENT BAR */}
      <div className="announcement-bar">
        <Sparkles size={14} />
        <span>Discover something new. Your next favorite is waiting.</span>
        <ArrowRight size={14} />
      </div>

      {/* NAVIGATION */}

      {/* RESPONSIVE NAVIGATION */}
      <header className={`store-header ${mobileMenuOpen ? "menu-open" : ""}`}>
        {/* LOGO */}
        <a
          href="#home"
          className="store-logo"
          onClick={() => {
            setActivePage("shop");
            closeMobileMenu();
          }}
        >
          <img
            src="/NOVA Market logo.png"
            alt="NOVA icon"
            className="store-logo-image"
          />

          <span className="store-logo-text">
            NOVA<span className="logo-accent">.</span>
          </span>
        </a>

        {/* NAVIGATION LINKS */}
        <nav
          className={`main-navigation ${
            mobileMenuOpen ? "mobile-navigation-open" : ""
          }`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <a
            className="nav-active"
            href="#home"
            onClick={() => {
              setActivePage("shop");
              closeMobileMenu();
            }}
          >
            Home
          </a>

          <a
            href="#products"
            onClick={() => {
              setActivePage("shop");
              closeMobileMenu();
            }}
          >
            Shop
          </a>

          <a
            href="/why-nova"
            onClick={(event) => {
              event.preventDefault();
              setActivePage("why-nova");
              closeMobileMenu();
            }}
          >
            Why NOVA
          </a>

          <button
            type="button"
            className={`nav-page-button ${
              activePage === "orders" ? "nav-active" : ""
            }`}
            onClick={() => {
              setActivePage("orders");
              closeMobileMenu();
            }}
          >
            My Orders
          </button>

          <button
            type="button"
            className="nav-page-button"
            onClick={() => {
              window.location.href = "/admin/login";
              closeMobileMenu();
            }}
          >
            <ShieldUser size={17} />
            Admin Login
          </button>

          {/* Mobile Shopping CTA */}
          <a
            href="#products"
            className="mobile-nav-shop-link"
            onClick={closeMobileMenu}
          >
            Explore Store
            <ArrowUpRight size={16} />
          </a>
        </nav>

        {/* HEADER ACTIONS */}
        <div className="store-header-actions">
          {/* Shopping Cart */}
          <CartButton />

          {/* Dark / Light Theme */}
          <ThemeToggle />

          {/* Desktop CTA */}
          <a href="#products" className="header-shop-button">
            Explore Store
            <ArrowUpRight size={16} />
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen((current) => !current)}
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="primary-navigation"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main>
        {activePage === "why-nova" ? (
          <WhyNova
            products={products}
            setActivePage={setActivePage}
            closeMobileMenu={closeMobileMenu}
          />
        ) : activePage === "orders" ? (
          <OrderHistory />
        ) : (
          <>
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
                  Explore a thoughtfully selected collection of everyday
                  essentials, modern accessories, and products worth
                  discovering.
                </p>

                <div className="hero-actions">
                  <a href="#products" className="hero-primary-button">
                    Explore Collection
                    <ArrowRight size={18} />
                  </a>

                  <span className="hero-product-count">
                    {loading
                      ? "Discovering products..."
                      : error
                        ? "Catalog unavailable"
                        : `${products.length} Products`}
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

                <div className="hero-orbit-gallery">
                  <div className="hero-orbit-track">
                    {products?.slice(0, 6).map((product, index) => (
                      <button
                        type="button"
                        className="orbit-product"
                        key={product.id}
                        style={{
                          "--product-angle": `${index * 60}deg`,
                        }}
                        onClick={() => setSelectedHeroProduct(product)}
                        aria-label={`View details for ${product.title}`}
                      >
                        <div className="orbit-product-image">
                          <img
                            src={product.image}
                            alt={product.title}
                            loading="lazy"
                          />
                        </div>

                        <div className="orbit-product-info">
                          <span>{product.title}</span>
                          <strong>${Number(product.price).toFixed(2)}</strong>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="hero-orbit-center">
                  <span>The Nova Edit</span>
                  <Sparkles size={22} />

                  <h2>
                    Good finds.
                    <br />
                    Great choices.
                  </h2>

                  <p>Discover more. Shop smarter.</p>
                </div>

                <div className="hero-orbit-hint">
                  <ArrowLeft size={14} />
                  Hover to pause
                  <ArrowRight size={14} />
                </div>
              </div>
              {selectedHeroProduct && (
                <div
                  className="nova-product-overlay"
                  onClick={() => setSelectedHeroProduct(null)}
                >
                  <div
                    className="nova-product-modal"
                    onClick={(event) => event.stopPropagation()}
                  >
                    <button
                      type="button"
                      className="nova-product-close"
                      onClick={() => setSelectedHeroProduct(null)}
                      aria-label="Close product details"
                    >
                      <X size={21} />
                    </button>

                    <div className="nova-product-modal-image">
                      <img
                        src={selectedHeroProduct.image}
                        alt={selectedHeroProduct.title}
                      />
                    </div>

                    <div className="nova-product-modal-content">
                      <span className="nova-product-category">
                        {selectedHeroProduct.category}
                      </span>

                      <h2>{selectedHeroProduct.title}</h2>

                      <div className="nova-product-rating">
                        <Star size={17} fill="currentColor" />
                        <strong>
                          {selectedHeroProduct.rating?.rate ?? "N/A"}
                        </strong>

                        <span>
                          ({selectedHeroProduct.rating?.count ?? 0} reviews)
                        </span>
                      </div>

                      <h3 className="nova-product-modal-price">
                        ${Number(selectedHeroProduct.price).toFixed(2)}
                      </h3>

                      <div className="nova-product-description">
                        <h4>Product Description</h4>
                        <p>{selectedHeroProduct.description}</p>
                      </div>

                      <button
                        type="button"
                        className="nova-product-modal-button"
                        onClick={() => setSelectedHeroProduct(null)}
                      >
                        Continue Exploring
                        <ArrowRight size={17} />
                      </button>
                    </div>
                  </div>
                </div>
              )}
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
                      : `${filteredProducts.length} of ${products.length} products`}
                </div>
              </div>

              <div className="catalog-divider" />

              {/* SEARCH AND SORT */}
              <div className="catalog-controls">
                <SearchBar
                  value={searchTerm}
                  onChange={setSearchTerm}
                  placeholder="Search by product name or description..."
                />

                <ProductSort
                  sortOption={sortOption}
                  onSortChange={setSortOption}
                />
              </div>

              {/* CATEGORY FILTER */}
              <div className="catalog-filter-heading">
                <div>
                  <h3>Browse by category</h3>
                  <p>Find products that match your interests.</p>
                </div>
              </div>

              <CategoryFilter
                products={products}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />

              {/* PRODUCT GRID HEADING */}
              <div className="product-grid-heading">
                <span>
                  {selectedCategory === "all"
                    ? "ALL PRODUCTS"
                    : selectedCategory.toUpperCase()}
                </span>

                <span>{filteredProducts.length} RESULTS</span>
              </div>

              {/* PRODUCT RESULTS */}
              <ProductGrid
                products={filteredProducts}
                loading={loading}
                error={error}
                onRetry={refetch}
                emptyTitle="No matching products"
                emptyDescription="Try a different search term or select another category."
              />

              {/* CLEAR FILTERS */}
              {!loading && !error && hasActiveFilters && (
                <div className="clear-filters-wrapper">
                  <button
                    type="button"
                    className="clear-filters-button"
                    onClick={handleClearFilters}
                  >
                    <Search size={15} />
                    Clear search and filters
                  </button>
                </div>
              )}
            </section>
          </>
        )}
      </main>

      {/* FOOTER */}
      <footer className="store-footer">
        <a
          href="#home"
          className="store-logo"
          onClick={() => {
            setActivePage("shop");
            closeMobileMenu();
          }}
        >
          <img
            src="/NOVA Market logo.png"
            alt="NOVA icon"
            className="store-logo-image"
          />

          <span className="store-logo-text">
            NOVA<span className="logo-accent">.</span>
          </span>
        </a>

        <p>A modern shopping experience built with React.js.</p>

        <span>© {new Date().getFullYear()} NOVA MARKET. Demo Store.</span>
      </footer>

      {/* GLOBAL SHOPPING CART */}
      <CartDrawer onViewOrders={() => setActivePage("orders")} />

      {/* Global Back To Top */}
      <BackToTop />
    </div>
  );
}

export default App;
