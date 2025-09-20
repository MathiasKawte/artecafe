import React, { useEffect } from "react";
import "../App.css"; 
import { initInteractions } from "../utils/interactive"; 
function openWhatsApp() {
  window.open("https://wa.me/51902016341", "_blank");
}

function Home() {
   useEffect(() => {
    initInteractions();
      }, []);
  return (
    <>
      {/* Cursor personalizado */}
      <div className="cursor-outer" id="cursorOuter"></div>
      <div className="cursor-inner" id="cursorInner"></div>
      
<nav className="nav" role="navigation" aria-label="Navegación principal">
  <div className="nav-logo">
    <a href="/login">WILMER PARDO</a>
  </div>
  <div className="nav-menu">
    <a href="#gallery" className="nav-link" aria-label="Ver galeria de obras">OBRAS</a>
    <a href="#services" className="nav-link" aria-label="Ver servicios disponibles">SERVICIOS</a>
    <a href="#book" className="nav-link" aria-label="Ver información del libro">LIBRO</a>
    <a href="#" onClick={openWhatsApp} className="nav-link" aria-label="Contactar por WhatsApp">CONTACTO</a>
  </div>
</nav>
      {/* Hero */}
      <header id="hero" className="hero" role="banner">
        <div className="hero-bg" aria-hidden="true"></div>
        <div className="hero-title">
          <div className="hero-text">
            <h1 className="hero-line1">CAFÉ</h1>
            <h1 className="hero-line2">ARTE</h1>
          </div>
          <img src="img/LogoSoloBlack.png" alt="Logo Café Arte" className="hero-logo" />
        </div>
        <div className="hero-meta" aria-label="Ubicación y año">VILLA RICA - PERÚ - 2025</div>
        <div className="hero-scroll" aria-hidden="true"></div>
      </header>

      {/* Gallery */}
      <section className="gallery" id="gallery" role="region" aria-labelledby="gallery-heading">
        <h2 id="gallery-heading" className="gallery-header">COLECCIÓN</h2>
        <div className="gallery-grid">
          <article className="artwork" itemScope itemType="https://schema.org/VisualArtwork" role="article">
            <img src="img/despertar.jpg" alt="obra despertar" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div className="artwork-inner" aria-hidden="true"></div>
            <div className="artwork-badge" aria-label="Con Realidad Aumentada">RA</div>
            <div className="artwork-content">
              <h3 className="artwork-title" itemProp="name">DESPERTAR</h3>
              <p className="artwork-price" itemProp="offers" itemScope itemType="https://schema.org/Offer">
                <span itemProp="price">S/. 4,200</span>
                <meta itemProp="priceCurrency" content="PEN" />
              </p>
            </div>
          </article>

          <article className="artwork" itemScope itemType="https://schema.org/VisualArtwork" role="article">
            <img src="img/raices.jpg" alt="obra raíces" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div className="artwork-inner" aria-hidden="true"></div>
            <div className="artwork-badge" aria-label="Con Realidad Aumentada">RA</div>
            <div className="artwork-content">
              <h3 className="artwork-title" itemProp="name">RAICES</h3>
              <p className="artwork-price" itemProp="offers" itemScope itemType="https://schema.org/Offer">
                <span itemProp="price">S/. 5,800</span>
                <meta itemProp="priceCurrency" content="PEN" />
              </p>
            </div>
          </article>

          <article className="artwork" itemScope itemType="https://schema.org/VisualArtwork" role="article">
            <img src="img/memoria.jpg" alt="obra memoria" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div className="artwork-inner" aria-hidden="true"></div>
            <div className="artwork-badge" aria-label="Con Realidad Aumentada">RA</div>
            <div className="artwork-content">
              <h3 className="artwork-title" itemProp="name">MEMORIA</h3>
              <p className="artwork-price" itemProp="offers" itemScope itemType="https://schema.org/Offer">
                <span itemProp="price">S/. 3,500</span>
                <meta itemProp="priceCurrency" content="PEN" />
              </p>
            </div>
          </article>

          <article className="artwork" itemScope itemType="https://schema.org/VisualArtwork" role="article">
            <img src="img/ancestral.jpg" alt="obra ancestral" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div className="artwork-inner" aria-hidden="true"></div>
            <div className="artwork-badge" aria-label="Con Realidad Aumentada">RA</div>
            <div className="artwork-content">
              <h3 className="artwork-title" itemProp="name">ANCESTRAL</h3>
              <p className="artwork-price" itemProp="offers" itemScope itemType="https://schema.org/Offer">
                <span itemProp="price">S/. 6,200</span>
                <meta itemProp="priceCurrency" content="PEN" />
              </p>
            </div>
          </article>

          <article className="artwork" itemScope itemType="https://schema.org/VisualArtwork" role="article">
            <img src="img/cosecha.jpg" alt="obra cosecha" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div className="artwork-inner" aria-hidden="true"></div>
            <div className="artwork-badge" aria-label="Con Realidad Aumentada">RA</div>
            <div className="artwork-content">
              <h3 className="artwork-title" itemProp="name">COSECHA</h3>
              <p className="artwork-price" itemProp="offers" itemScope itemType="https://schema.org/Offer">
                <span itemProp="price">S/. 4,800</span>
                <meta itemProp="priceCurrency" content="PEN" />
              </p>
            </div>
          </article>

          <article className="artwork" itemScope itemType="https://schema.org/VisualArtwork" role="article">
            <img src="img/montana.jpg" alt="obra montaña" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div className="artwork-inner" aria-hidden="true"></div>
            <div className="artwork-badge" aria-label="Con Realidad Aumentada">RA</div>
            <div className="artwork-content">
              <h3 className="artwork-title" itemProp="name">MONTAÑA</h3>
              <p className="artwork-price" itemProp="offers" itemScope itemType="https://schema.org/Offer">
                <span itemProp="price">S/. 5,200</span>
                <meta itemProp="priceCurrency" content="PEN" />
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Services */}
      <section className="services" id="services" role="region" aria-labelledby="services-heading">
        <h2 id="services-heading" className="sr-only">Servicios Disponibles</h2>
        <div className="services-container">
          <div className="service-card murales" itemScope itemType="https://schema.org/Service">
            <div className="service-number" aria-hidden="true">01</div>
            <h3 className="service-title" itemProp="name">MURALES</h3>
            <p className="service-desc" itemProp="description">REALIDAD AUMENTADA</p>
          </div>
          <div className="service-card originales" itemScope itemType="https://schema.org/Service">
            <div className="service-number" aria-hidden="true">02</div>
            <h3 className="service-title" itemProp="name">ORIGINALES</h3>
            <p className="service-desc" itemProp="description">PIEZAS ARTÍSTICAS</p>
          </div>
          <div className="service-card replicas" itemScope itemType="https://schema.org/Service">
            <div className="service-number" aria-hidden="true">03</div>
            <h3 className="service-title" itemProp="name">RÉPLICAS</h3>
            <p className="service-desc" itemProp="description">EDICIÓN LIMITADA</p>
          </div>
        </div>
      </section>

      {/* Book */}
      <section className="book" id="book" role="region" aria-labelledby="book-heading">
        <div className="book-container">
          <div className="book-visual" role="img" aria-label="Portada del libro Selva">
            <video autoPlay muted loop playsInline style={{ width: "100%", height: "100%", objectFit: "cover" }}>
              <source src="video/aveVideo.mp4" type="video/mp4" />
            </video>
            <div className="book-visual-text">SELVA</div>
          </div>
          <div className="book-content" itemScope itemType="https://schema.org/Book">
            <h2 id="book-heading" itemProp="name">LIBRO<br />ILUSTRADO</h2>
            <ul className="book-features" itemProp="description">
              <li>Fauna de Selva Central</li>
              <li>Realidad Aumentada</li>
              <li>Inteligencia Artificial</li>
              <li>Multiples Historias</li>
            </ul>
            <meta itemProp="author" content="Wilmer Pardo" />
          </div>
        </div>
      </section>

      {/* Recognition */}
      <section   id="recognition" className="recognition" role="region" aria-labelledby="recognition-heading">
        <div className="recognition-circle">
          <h2 id="recognition-heading" className="recognition-title">RECONOCI<br />MIENTOS</h2>
          <span className="award" role="listitem">
            <img src="img/expocafe.png" alt="Premio EXPOCAFÉ" style={{ maxWidth: "50px", verticalAlign: "middle", marginRight: "6px", opacity: 0.85 }} />
            EXPOCAFÉ
          </span>
          <span className="award" role="listitem">
            <img src="img/iws.png" alt="Premio IWS" style={{ maxWidth: "50px", verticalAlign: "middle", marginRight: "6px", opacity: 0.85 }} />
            IWS
          </span>
          <span className="award" role="listitem">
            <img src="img/premionacional.jpg" alt="Premio Nacional" style={{ maxWidth: "50px", verticalAlign: "middle", marginRight: "6px", opacity: 0.85 }} />
            NACIONAL
          </span>
          <span className="award" role="listitem">
            <img src="img/premiocafe.png" alt="Premio Cafelab" style={{ maxWidth: "50px", verticalAlign: "middle", marginRight: "6px", opacity: 0.85 }} />
            CAFELAB
          </span>
          <span className="award" role="listitem">
            <img src="img/prensa.png" alt="Prensa" style={{ maxWidth: "50px", verticalAlign: "middle", marginRight: "6px", opacity: 0.85 }} />
            PRENSA
          </span>
          <span className="award" role="listitem">
            <img src="img/20152025.png" alt="2015-2025" style={{ maxWidth: "40px", verticalAlign: "middle", marginRight: "6px", opacity: 0.85 }} />
            2015 – 2025
          </span>
        </div>
      </section>

      {/* WhatsApp */}
      <a href="#" className="whatsapp" onClick={openWhatsApp} aria-label="Contactar por WhatsApp" title="Contactar por WhatsApp" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.149-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
        </svg>
      </a>
    </>
  );
}

export default Home;

