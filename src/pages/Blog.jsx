import React, { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Blog = () => {
  useEffect(() => {
        document.title = "Blog | Elan Beauty Salon"; // ✅ Title changes here
      }, []);
  const blogData = [
    {
      img: "https://milanonailsalon.com/wp-content/uploads/2025/07/Screenshot-2025-07-26-at-3.27.08-AM-scaled-e1753514948796.png",
      alt: "What Is Permanent Makeup and How Long Does Permanent Makeup Last?",
      title: "What Is Permanent Makeup and How Long Does Permanent Makeup Last?",
      link: "https://milanonailsalon.com/permanent-makeup/",
      desc: "🖋️ Permanent makeup is a revolutionary beauty solution that saves time and enhances your look...",
    },
    {
      img: "https://milanonailsalon.com/wp-content/uploads/2025/07/Black-and-White-Modern-Typography-Initial-B-Icons-Travel-Logo-2.jpg",
      alt: "Lip Blush Tattoo – Natural Color for Perfect Lips",
      title: "Lip Blush Tattoo – Natural Color for Perfect Lips",
      link: "https://milanonailsalon.com/lip-blush-tattoo-natural-color-for-perfect-lips/",
      desc: "💄 Lip Blush Tattoo – A natural approach to beautiful, long-lasting lip color...",
    },
    {
      img: "https://milanonailsalon.com/wp-content/uploads/2025/07/Black-and-White-Modern-Typography-Initial-B-Icons-Travel-Logo-1-e1753510680943.jpg",
      alt: "6 Essential Things to Know Before Getting Eyelash Extensions",
      title: "6 Essential Things to Know Before Getting Eyelash Extensions",
      link: "https://milanonailsalon.com/6-essential-things-to-know-before-getting-eyelash-extensions/",
      desc: "👁️ Eyelash extensions are a beauty game-changer. They make your eyes pop effortlessly...",
    },
    {
      img: "https://milanonailsalon.com/wp-content/uploads/2025/02/powder-brow-image-rotated-1.jpg",
      alt: "Ombre / Powder Brows",
      title: "Ombre / Powder Brows",
      link: "https://milanonailsalon.com/what-are-powder-brows/",
      desc: "✨ Powder Brows, also known as Ombre Brows, are a type of semi-permanent makeup...",
    },
  ];

  return (
    <>
      {/* Breadcrumb */}
   {/* Breadcrumb with Slider */}
<section
  id="breadcrumb-section"
  className="breadcrumb-section mma-container clearfix"
  style={{
    backgroundImage:
      "url(https://vidocenter.com/wp-content/uploads/2025/02/background_header.png)",
    backgroundSize: "cover",
    backgroundPosition: "center",
    padding: "100px 0",
  }}
>
  <div className="design-image-1 clearfix"></div>

  {/* Blog Slider Inside Breadcrumb */}
  <div className="container">
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={20}
      slidesPerView={3}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 3000 }}
      loop
    >
      {blogData.map((item, index) => (
        <SwiperSlide key={index}>
          <div className="big-blog-item clearfix">
            <div className="blog-image">
              <img src={item.img} alt={item.alt} />
            </div>
            <div className="blog-content">
              <h3 className="blog-title mb-30">
                <a href={item.link} className="title-link">
                  {item.title}
                </a>
              </h3>
              <p className="item-paragraph mb-45">{item.desc}</p>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
</section>


      {/* Blog Slider */}
      <section className="blog-slider-section pt-5 pb-5">
        <div className="container">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={3}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000 }}
            loop
          >
            {blogData.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="big-blog-item clearfix">
                  <div className="blog-image">
                    <img src={item.img} alt={item.alt} />
                  </div>
                  <div className="blog-content">
                    <h3 className="blog-title mb-30">
                      <a href={item.link} className="title-link">
                        {item.title}
                      </a>
                    </h3>
                    <p className="item-paragraph mb-45">{item.desc}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Blog Grid */}
      <section
        id="blog-section"
        className="blog-section sec-ptb-160 pb-0 clearfix"
      >
        <div className="container">
          <div className="row justify-content-center">
            {blogData.map((item, index) => (
              <div
                className="big-blog-item clearfix col-md-4 col-12 mb-4"
                key={index}
              >
                <div className="blog-image">
                  <img src={item.img} alt={item.alt} />
                </div>
                <div className="blog-content">
                  <h3 className="blog-title mb-30">
                    <a href={item.link} className="title-link">
                      {item.title}
                    </a>
                  </h3>
                  <p className="item-paragraph mb-45">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
