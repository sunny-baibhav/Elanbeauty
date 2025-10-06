import React, { useEffect } from 'react'
import '../styles/MenuBook.css';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
const Home = () => {
  useEffect(() => {
    document.title = "Home | Elan Beauty Salon"; // ✅ Title changes here
  }, []);

   const services = [
    {
      title: "Permanent Makeup",
      image:
        "https://milanonailsalon.com/wp-content/uploads/2024/10/permanent-make-up.webp",
    },
    {
      title: "SPA",
      image:
        "https://milanonailsalon.com/wp-content/uploads/2024/10/skincare.webp",
    },
    {
      title: "EYELASHES",
      image:
        "https://milanonailsalon.com/wp-content/uploads/2024/10/eye-lashes.jpg",
    },
    {
      title: "MANICURE",
      image:
        "https://milanonailsalon.com/wp-content/uploads/2024/10/artificial_nails.webp",
    },
    {
      title: "PEDICURE",
      image:
        "https://milanonailsalon.com/wp-content/uploads/2024/10/pedicure.jpg",
    },
  ];
  return (
    <>
     <section className="video" style={{ padding: 0 }}>
    <iframe
      width="100%"
      height={650}
      src="https://www.youtube.com/embed/e47LgG9XNsw?autoplay=1&mute=1"
      title="Elan Beauty SALON | Lashes & Permanent Makeup | Best Nail Salon in Mansfield Center, CT 06250 | (860) 942-8299"
      frameBorder={0}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen=""
    />
  </section>
  <section className="home-2">
    <div className="container">
      <div className="row">
        <div className="col-md-6 col-12">
          <img
            src="https://milanonailsalon.com/wp-content/uploads/2023/06/gallery-3_Fotor.jpg"
            alt=""
          />
        </div>
        <div className="col-md-6 col-12">
          <h2>Welcome to</h2>
          <div className="accordion" id="accordionPanelsStayOpenExample">
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button "
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapse-0"
                  aria-expanded="true"
                  aria-controls="collapse-0"
                ></button>
              </h2>
              <div id="collapse-0" className="accordion-collapse collapse show">
                <div className="accordion-body">
                  <h3>Elan Beauty SALON | Lashes &amp; Permanent Makeup</h3>
                  <p data-start={317} data-end={479}>
                    Located in the heart of Mansfield Center, Elan Beauty Salon
                    is your trusted destination for premium beauty services in a
                    clean, elegant, and relaxing environment.
                  </p>
                  <p data-start={481} data-end={724}>
                    Our salon offers a full range of services including{" "}
                    <strong data-start={533} data-end={555}>
                      eyelash extensions
                    </strong>
                    ,{" "}
                    <strong data-start={557} data-end={577}>
                      permanent makeup
                    </strong>
                    ,{" "}
                    <strong data-start={579} data-end={592}>
                      nail care
                    </strong>
                    , and{" "}
                    <strong data-start={598} data-end={615}>
                      facial waxing
                    </strong>{" "}
                    — all delivered by licensed, experienced technicians who are
                    passionate about enhancing your natural beauty.
                  </p>
                  <p data-start={726} data-end={1019}>
                    Whether you’re preparing for a special event, maintaining
                    your everyday glow, or simply treating yourself, we are here
                    to provide you with top-notch service tailored to your
                    needs. Our commitment to{" "}
                    <strong data-start={925} data-end={975}>
                      sanitation, quality, and customer satisfaction
                    </strong>{" "}
                    sets us apart in the local beauty industry.
                  </p>
                  <p data-start={1021} data-end={1154}>
                    At Elan Beauty Salon, we don’t just offer beauty services —
                    we deliver a luxurious experience that helps you look and
                    feel your best.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
 <section className="home-3">
        <div
          className="section-header clearfix"
          style={{
            textAlign: "center",
            marginBottom: "40px",
            padding: "0 15px",
          }}
        >
          <span
            style={{
              display: "block",
              fontSize: "18px",
              color: "#888",
              marginBottom: "8px",
            }}
          >
            What We Do!
          </span>
          <h2
            style={{
              fontSize: "32px",
              fontWeight: "bold",
              margin: 0,
              color: "#333",
            }}
          >
            Our Services
          </h2>
        </div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000 }}
          loop
          breakpoints={{
            576: { slidesPerView: 2 },
            992: { slidesPerView: 3 },
          }}
          style={{ padding: "0 15px" }}
        >
          {services.map((service, index) => (
            <SwiperSlide key={index}>
              <div
                className="service-card"
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "10px",
                  overflow: "hidden",
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                  transition:
                    "transform 0.3s ease, box-shadow 0.3s ease",
                }}
              >
                <a
                  href="#"
                  style={{
                    textDecoration: "none",
                    color: "inherit",
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                  }}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    style={{
                      width: "100%",
                      height: "220px",
                      objectFit: "cover",
                    }}
                  />
                  <div
                    style={{
                      padding: "16px",
                      flexGrow: 1,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <h3
                      style={{
                        fontSize: "20px",
                        margin: 0,
                        color: "#222",
                        textAlign: "center",
                      }}
                    >
                      {service.title}
                    </h3>
                  </div>
                </a>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <style>
          {`
            @media (hover: hover) {
              .service-card:hover {
                transform: translateY(-5px);
                box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
              }
            }
          `}
        </style>
      </section>




  <div className="section-content">
    <div className="section-header clearfix">
      <span>Our Prices</span>
      <h2>Popular Service Offers</h2>
    </div>
    <div className="menu-design-demo">
      <div className="bb-custom-wrapper">
        <div id="bb-bookblock" className="bb-bookblock bb-vertical">
          <div className="bb-item" style={{ display: "none" }}>
            {/* Mặt first */}
            <div className="bb-custom-side first">
              <a
                href="https://milanonailsalon.com/wp-content/uploads/2025/03/1-scaled.jpg"
                data-fancybox="e-menu-service-gallery"
              >
                <img
                  decoding="async"
                  alt="milano"
                  src="https://milanonailsalon.com/wp-content/uploads/2025/03/1-scaled.jpg"
                />
                <span className="page">1</span>{" "}
                {/* Display current page number */}
              </a>
            </div>
            {/* Mặt last */}
            <div className="bb-custom-side last">
              <a
                href="https://milanonailsalon.com/wp-content/uploads/2025/03/eylash-menu-1-scaled.jpg"
                data-fancybox="e-menu-service-gallery"
              >
                <img
                  decoding="async"
                  alt="milano"
                  src="https://milanonailsalon.com/wp-content/uploads/2025/03/eylash-menu-1-scaled.jpg"
                />
                <span className="page">2</span> {/* Display next page number */}
              </a>
            </div>
          </div>
          <div className="bb-item" style={{ display: "none" }}>
            {/* Mặt first */}
            <div className="bb-custom-side first">
              <a
                href="https://milanonailsalon.com/wp-content/uploads/2025/03/eylash-menu-2-scaled.jpg"
                data-fancybox="e-menu-service-gallery"
              >
                <img
                  decoding="async"
                  alt="milano"
                  src="https://milanonailsalon.com/wp-content/uploads/2025/03/eylash-menu-2-scaled.jpg"
                />
                <span className="page">3</span>{" "}
                {/* Display current page number */}
              </a>
            </div>
            {/* Mặt last */}
            <div className="bb-custom-side last">
              <a
                href="https://milanonailsalon.com/wp-content/uploads/2025/03/tattoo-scaled.jpg"
                data-fancybox="e-menu-service-gallery"
              >
                <img
                  decoding="async"
                  alt="milano"
                  src="https://milanonailsalon.com/wp-content/uploads/2025/03/tattoo-scaled.jpg"
                />
                <span className="page">4</span> {/* Display next page number */}
              </a>
            </div>
          </div>
          <div className="bb-item" style={{ display: "none" }}>
            {/* Mặt first */}
            <div className="bb-custom-side first">
              <a
                href="https://milanonailsalon.com/wp-content/uploads/2025/03/menu-pedicure-1-1-scaled.jpg"
                data-fancybox="e-menu-service-gallery"
              >
                <img
                  decoding="async"
                  alt="milano"
                  src="https://milanonailsalon.com/wp-content/uploads/2025/03/menu-pedicure-1-1-scaled.jpg"
                />
                <span className="page">5</span>{" "}
                {/* Display current page number */}
              </a>
            </div>
            {/* Mặt last */}
            <div className="bb-custom-side last">
              <a
                href="https://milanonailsalon.com/wp-content/uploads/2025/03/menu-pedicure-2-1-scaled.jpg"
                data-fancybox="e-menu-service-gallery"
              >
                <img
                  decoding="async"
                  alt="milano"
                  src="https://milanonailsalon.com/wp-content/uploads/2025/03/menu-pedicure-2-1-scaled.jpg"
                />
                <span className="page">6</span> {/* Display next page number */}
              </a>
            </div>
          </div>
          <div className="bb-item" style={{ display: "none" }}>
            {/* Mặt first */}
            <div className="bb-custom-side first">
              <a
                href="https://milanonailsalon.com/wp-content/uploads/2025/03/menu-pedicure-3-1-scaled.jpg"
                data-fancybox="e-menu-service-gallery"
              >
                <img
                  decoding="async"
                  alt="milano"
                  src="https://milanonailsalon.com/wp-content/uploads/2025/03/menu-pedicure-3-1-scaled.jpg"
                />
                <span className="page">7</span>{" "}
                {/* Display current page number */}
              </a>
            </div>
            {/* Mặt last */}
            <div className="bb-custom-side last">
              <a
                href="https://milanonailsalon.com/wp-content/uploads/2025/03/menu-hand-1-scaled.jpg"
                data-fancybox="e-menu-service-gallery"
              >
                <img
                  decoding="async"
                  alt="milano"
                  src="https://milanonailsalon.com/wp-content/uploads/2025/03/menu-hand-1-scaled.jpg"
                />
                <span className="page">8</span> {/* Display next page number */}
              </a>
            </div>
          </div>
          <div className="bb-item" style={{ display: "none" }}>
            {/* Mặt first */}
            <div className="bb-custom-side first">
              <a
                href="https://milanonailsalon.com/wp-content/uploads/2025/03/full-menu-2-scaled.jpg"
                data-fancybox="e-menu-service-gallery"
              >
                <img
                  decoding="async"
                  alt="milano"
                  src="https://milanonailsalon.com/wp-content/uploads/2025/03/full-menu-2-scaled.jpg"
                />
                <span className="page">9</span>{" "}
                {/* Display current page number */}
              </a>
            </div>
            {/* Mặt last */}
            <div className="bb-custom-side last">
              <a
                href="https://milanonailsalon.com/wp-content/uploads/2025/03/addition-last-page-scaled.jpg"
                data-fancybox="e-menu-service-gallery"
              >
                <img
                  decoding="async"
                  alt="milano"
                  src="https://milanonailsalon.com/wp-content/uploads/2025/03/addition-last-page-scaled.jpg"
                />
                <span className="page">10</span>{" "}
                {/* Display next page number */}
              </a>
            </div>
          </div>
        </div>
        <nav>
          <a
            id="bb-nav-first"
            href="#"
            className="bb-custom-icon bb-custom-icon-first"
          >
            First page
          </a>
          <a
            id="bb-nav-prev"
            href="#"
            className="bb-custom-icon bb-custom-icon-arrow-left"
          >
            Previous
          </a>
          <a
            id="bb-nav-next"
            href="#"
            className="bb-custom-icon bb-custom-icon-arrow-right"
          >
            Next
          </a>
          <a
            id="bb-nav-last"
            href="#"
            className="bb-custom-icon bb-custom-icon-last"
          >
            Last page
          </a>
        </nav>
      </div>
    </div>
  </div>
  <section className="home-5">
    <div className="container">
      <div className="content">
        <h2>BOOK YOUR TIME TO GET ART MANICURE</h2>
        <p>
          It is our pleasure to provide you with a comfortable and friendly
          place where you can truly relax and pampered
        </p>
        <a
          href="https://milano.vidobooking.com/?v=1"
          className="primary-button"
          rel="nofollow noopener"
          target="_blank"
        >
          Book Appointment
        </a>
      </div>
    </div>
  </section>
  <section className="home-6">
    <div className="section-header clearfix">
      <span>Elan Beauty Salon | Lash &amp; Brows - PMU | (860) 942-8299</span>
      <h2>Gallery Nail</h2>
    </div>
    <div className="gallery">
      <div className="row">
        <div className="col-md-3 col-12">
          <img
            src="https://milanonailsalon.com/wp-content/uploads/2023/06/355708082_155673774181724_3373586123517119533_n.jpeg"
            alt=""
          />
        </div>
        <div className="col-md-3 col-12">
          <img
            src="https://milanonailsalon.com/wp-content/uploads/2023/06/355685968_155673924181709_5931236906165560327_n.jpeg"
            alt=""
          />
        </div>
        <div className="col-md-3 col-12">
          <img
            src="https://milanonailsalon.com/wp-content/uploads/2023/06/356063531_155673524181749_3400112425759529063_n.jpeg"
            alt=""
          />
        </div>
        <div className="col-md-3 col-12">
          <img
            src="https://milanonailsalon.com/wp-content/uploads/2023/06/356233679_155673740848394_5328425046202584349_n.jpeg"
            alt=""
          />
        </div>
      </div>
    </div>
  </section>
</>

  )
}

export default Home