import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Gem,
  HeartHandshake,
  ShoppingBag,
  Sparkles,
  ShieldCheck,
  Target,
  Eye,
  Leaf,
  Star,
  Compass,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import "./WhyNova.css";
import useProducts from "../hooks/useProducts";

const values = [
  {
    icon: Gem,
    title: "Quality Selection",
    description:
      "We bring together products that focus on quality, usefulness, and everyday value.",
  },
  {
    icon: HeartHandshake,
    title: "Customer First",
    description:
      "Your shopping experience matters. We aim to make every interaction simple and enjoyable.",
  },
  {
    icon: Sparkles,
    title: "Everyday Discovery",
    description:
      "Explore different products and discover something that complements your lifestyle.",
  },
  {
    icon: ShieldCheck,
    title: "Trust & Transparency",
    description:
      "We believe in clear product information and a straightforward shopping experience.",
  },
];

const benefits = [
  {
    icon: ShoppingBag,
    title: "Easy Shopping",
    description:
      "Explore products through a clean and user-friendly shopping experience.",
  },
  {
    icon: Compass,
    title: "Discover More",
    description:
      "Browse different collections and find products for your everyday needs.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Focused",
    description:
      "We value your feedback and aim to make your shopping journey better.",
  },
];

export default function WhyNova({
  onExplore,
  products = [],
  setActivePage,
  closeMobileMenu,
}) {
  const navigate = useNavigate();
  const { products: storeProducts = [], loading, error } = useProducts();

  // Use parent products when provided; otherwise use StoreAPI products.
  const featuredProducts = products.length > 0 ? products : storeProducts;

  const featuredCarouselRef = useRef(null);
  const scrollFeatured = (direction) => {
    if (!featuredCarouselRef.current) return;

    const container = featuredCarouselRef.current;

    const scrollAmount = container.clientWidth * 0.85;

    container.scrollBy({
      left: direction === "next" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };
  return (
    <div className="why-nova-page">
      {/* HERO */}
      <section className="why-nova-hero">
        <div className="why-nova-hero-content">
          <span className="why-nova-eyebrow">
            <Sparkles size={15} />
            The Nova difference
          </span>

          <h1>
            Shopping should feel
            <span>different.</span>
          </h1>

          <p>
            Welcome to NOVA MARKET — a place to discover everyday essentials,
            modern accessories, and products worth exploring.
          </p>

          <button
            type="button"
            className="why-nova-primary-button"
            onClick={onExplore}
          >
            Explore our collection
            <ArrowRight size={18} />
          </button>

          <div className="why-nova-hero-note">
            <span />
            Discover more. Shop smarter.
          </div>
        </div>

        <div className="why-nova-hero-visual">
          <div className="why-nova-circle circle-one" />
          <div className="why-nova-circle circle-two" />

          <div className="why-nova-visual-card">
            <div className="why-nova-visual-icon">
              <ShoppingBag size={55} strokeWidth={1.2} />
            </div>

            <span>Welcome to</span>

            <h2>NOVA MARKET</h2>

            <p>Good finds. Great choices.</p>
          </div>

          <div className="why-nova-floating-card floating-top">
            <Gem size={19} />
            <span>Quality Selection</span>
          </div>

          <div className="why-nova-floating-card floating-bottom">
            <HeartHandshake size={19} />
            <span>Customer First</span>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="why-nova-story">
        <div className="why-nova-story-label">
          <span className="why-nova-eyebrow">Our story</span>
          <div className="why-nova-small-line" />
        </div>

        <div className="why-nova-story-content">
          <h2>
            A fresh perspective on
            <span>everyday shopping.</span>
          </h2>

          <p>
            NOVA MARKET is built around a simple idea: finding products you need
            should be easy, convenient, and enjoyable.
          </p>

          <p>
            We bring different product categories together in one place, helping
            shoppers discover interesting finds for their everyday lives.
          </p>

          <p>
            Our goal is to keep improving the way people discover products,
            explore collections, and shop online.
          </p>
        </div>
      </section>

      {/* FEATURED NOVA COLLECTION */}

      <section className="why-nova-featured">
        <div className="why-nova-featured-heading">
          <div>
            <span className="why-nova-eyebrow">
              <Sparkles size={15} />
              Discover something special
            </span>

            <h2>Featured at NOVA.</h2>

            <p>
              Explore our selected products and discover something you'll love.
            </p>
          </div>

          <div className="why-nova-carousel-actions">
            <button
              type="button"
              onClick={() => scrollFeatured("prev")}
              aria-label="Previous products"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={() => scrollFeatured("next")}
              aria-label="Next products"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {loading && featuredProducts.length === 0 ? (
          <div className="why-nova-featured-empty">
            <ShoppingBag size={30} />
            <p>Loading NOVA products...</p>
          </div>
        ) : error && featuredProducts.length === 0 ? (
          <div className="why-nova-featured-empty">
            <ShoppingBag size={30} />
            <p>Unable to load products. Please try again.</p>
          </div>
        ) : featuredProducts.length > 0 ? (
          <>
            <div className="why-nova-carousel" ref={featuredCarouselRef}>
              {featuredProducts.slice(0, 9).map((product) => (
                <article className="why-nova-carousel-card" key={product.id}>
                  <div className="why-nova-carousel-image">
                    <img
                      src={product.image}
                      alt={product.title || "NOVA product"}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />

                    <span className="why-nova-featured-tag">NOVA PICK</span>
                  </div>

                  <div className="why-nova-carousel-content">
                    <span className="why-nova-featured-category">
                      {product.category}
                    </span>

                    <h3>{product.title}</h3>

                    <div className="why-nova-mini-rating">
                      <Star size={14} fill="currentColor" />

                      <strong>{product.rating?.rate ?? "N/A"}</strong>

                      <small>({product.rating?.count ?? 0} reviews)</small>
                    </div>

                    <div className="why-nova-carousel-bottom">
                      <strong>${Number(product.price).toFixed(2)}</strong>

                      <button
                        type="button"
                        onClick={onExplore}
                        aria-label={`Explore ${product.title}`}
                      >
                        <ArrowRight size={17} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="why-nova-carousel-footer">
              <span>
                Showing {Math.min(featuredProducts.length, 9)} selected products
              </span>

              <button
                type="button"
                onClick={() => {
                  setActivePage("shop");
                  closeMobileMenu();
                }}
              >
                View all products
                <ArrowRight size={16} />
              </button>
            </div>
          </>
        ) : (
          <div className="why-nova-featured-empty">
            <ShoppingBag size={30} />
            <p>Our collection is being prepared. Please explore again soon.</p>
          </div>
        )}
      </section>

      {/* MISSION AND VISION */}
      <section className="why-nova-purpose">
        <article className="why-nova-purpose-card mission-card">
          <div className="why-nova-purpose-icon">
            <Target size={27} />
          </div>

          <span>Our mission</span>

          <h2>Making shopping simpler.</h2>

          <p>
            To create an accessible and enjoyable online shopping experience
            where customers can discover useful products with confidence.
          </p>
        </article>

        <article className="why-nova-purpose-card vision-card">
          <div className="why-nova-purpose-icon">
            <Eye size={27} />
          </div>

          <span>Our vision</span>

          <h2>A smarter way to discover.</h2>

          <p>
            To grow into a trusted shopping destination known for convenience,
            thoughtful product selection, and a customer-focused experience.
          </p>
        </article>
      </section>

      {/* VALUES */}
      <section className="why-nova-values">
        <div className="why-nova-section-heading">
          <span className="why-nova-eyebrow">What we believe in</span>

          <h2>
            The values behind
            <span>NOVA.</span>
          </h2>

          <p>
            The principles that guide how we build our store and serve our
            customers.
          </p>
        </div>

        <div className="why-nova-values-grid">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <article className="why-nova-value-card" key={value.title}>
                <div className="why-nova-value-icon">
                  <Icon size={25} />
                </div>

                <h3>{value.title}</h3>

                <p>{value.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* SHOPPING BENEFITS */}
      <section className="why-nova-benefits">
        <div className="why-nova-section-heading">
          <span className="why-nova-eyebrow">Your shopping experience</span>

          <h2>
            Small details.
            <span>Better experiences.</span>
          </h2>

          <p>
            We want every step of your shopping journey to feel straightforward
            and convenient.
          </p>
        </div>

        <div className="why-nova-benefits-grid">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article className="why-nova-benefit-card" key={benefit.title}>
                <div className="why-nova-benefit-icon">
                  <Icon size={27} />
                </div>

                <h3>{benefit.title}</h3>

                <p>{benefit.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* BRAND MESSAGE */}
      <section className="why-nova-message">
        <div className="why-nova-message-decoration">
          <Leaf size={85} />
        </div>

        <Star className="why-nova-message-star" size={25} />

        <span>Your next great find starts here</span>

        <h2>
          Ready to discover
          <br />
          something new?
        </h2>

        <p>
          Explore the NOVA MARKET collection and find something that fits your
          everyday lifestyle.
        </p>

        <button
          type="button"
          className="why-nova-cta-button"
          onClick={onExplore}
        >
          Start exploring
          <ArrowRight size={18} />
        </button>
      </section>
    </div>
  );
}
