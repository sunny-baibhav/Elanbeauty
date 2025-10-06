import React, { useEffect } from "react";

const Aboutus = () => {
  useEffect(() => {
    document.title = "About | Elan Beauty Salon";
  }, []);

  // Common wrapper for zigzag sections
  const sectionStyle = (bg = "#fafafa", reverse = false) => ({
    display: "flex",
    flexDirection: reverse ? "row-reverse" : "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "50px",
    padding: "80px 10%",
    background: bg,
    flexWrap: "wrap",
  });

  const textStyle = {
    flex: 1,
    minWidth: "320px",
    fontFamily: "Helvetica, Arial, sans-serif",
    fontSize: "1.1rem",
    lineHeight: "1.8",
    color: "#444",
  };

  const headingStyle = {
    fontSize: "2.2rem",
    fontWeight: "700",
    marginBottom: "20px",
    fontFamily: "'Playfair Display', serif",
    letterSpacing: "1.5px",
    position: "relative",
    paddingBottom: "10px",
    textTransform: "uppercase",
  };

  const headingUnderline = {
    content: "''",
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "60px",
    height: "3px",
    background: "linear-gradient(90deg, #ff4e50, #f9d423)",
    borderRadius: "2px",
  };

  const imageStyle = {
    flex: 1,
    minWidth: "320px",
    overflow: "hidden",
    borderRadius: "12px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
    transition: "transform 0.4s ease",
  };

  const imgStyle = {
    width: "100%",
    borderRadius: "12px",
    objectFit: "cover",
    transition: "transform 0.4s ease",
  };

  const btnStyle = {
    display: "inline-block",
    padding: "14px 34px",
    marginTop: "25px",
    background: "linear-gradient(45deg, #ff4e50, #f9d423)",
    color: "#fff",
    borderRadius: "30px",
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "1rem",
    letterSpacing: "1px",
    transition: "all 0.3s ease",
    boxShadow: "0 6px 15px rgba(0,0,0,0.2)",
  };

  const btnHover = {
    background: "linear-gradient(45deg, #f9d423, #ff4e50)",
    transform: "translateY(-3px)",
    boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
  };

  return (
    <>
      {/* Banner */}
      <div style={{ margin: 0, padding: 0 }}>
        <img
          src="https://milanonailspamansfield.com/wp-content/uploads/2024/10/snapedit_1728461685936.png"
          alt="Banner"
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </div>

      {/* Hero Section */}
      <div
        style={{
          textAlign: "center",
          padding: "80px 15%",
          background: "#fffaf7",
        }}
      >
        <h1
          style={{
            fontSize: "2.8rem",
            fontWeight: "700",
            marginBottom: "25px",
            fontFamily: "'Playfair Display', serif",
            color: "#222",
          }}
        >
          Let Your Beauty Bloom With Unbridled Spirit At Luxurious Salon
        </h1>
        <p
          style={{
            maxWidth: "850px",
            margin: "0 auto",
            fontSize: "1.2rem",
            lineHeight: "1.8",
            color: "#555",
          }}
        >
          Elan signifies the vibrant energy and unwavering commitment we bring
          to your beauty experience. From the moment you step inside our
          sophisticated space, every meticulously crafted corner exudes warmth
          and invites you to ignite your inner glow.
        </p>
      </div>

      {/* About Us */}
      <div style={sectionStyle("#fff7f7", false)}>
        <div style={textStyle}>
          <h2 style={headingStyle}>
            ABOUT US
            <span style={headingUnderline}></span>
          </h2>
          <p>
            At Elan, we believe that true beauty extends far beyond the surface.
          </p>
          <p>
            Our team is composed of highly skilled professionals from Korea,
            Vietnam, and Australia, each bringing their unique expertise and
            cultural influences to your experience.
          </p>
          <p>
            Whether you seek stylish makeup artistry, a rejuvenating facial, or
            a non-surgical procedure like Botox or laser treatments, our team is
            dedicated to delivering results tailored to your unique needs.
          </p>
          <a
            href="#"
            style={btnStyle}
            onMouseEnter={(e) =>
              Object.assign(e.target.style, btnHover)
            }
            onMouseLeave={(e) =>
              Object.assign(e.target.style, btnStyle)
            }
          >
            Learn More
          </a>
        </div>
        <div style={imageStyle}>
          <img
            src="https://elanbeauty.in/wp-content/uploads/2024/05/7f506c0eca7c70f111740e4abca1f9f0-e1715715443849-1024x759.jpeg"
            alt="Salon"
            style={imgStyle}
          />
        </div>
      </div>

      {/* Why Choose Us */}
      <div style={sectionStyle("#f3f8ff", true)}>
        <div style={textStyle}>
          <h2 style={headingStyle}>
            WHY CHOOSE US?
            <span style={headingUnderline}></span>
          </h2>
          <p>
            <strong>Expert Stylists:</strong> Modernized with trends. <br />
            <strong>Premium Products:</strong> Only top-rated trusted brands.{" "}
            <br />
            <strong>Personalized Consultations:</strong> Tailored services.{" "}
            <br />
            <strong>Relaxing Atmosphere:</strong> A serene, inviting space.{" "}
            <br />
            <strong>Korean Skincare:</strong> Radiant, glass skin techniques.{" "}
            <br />
            <strong>USA-Made Nails:</strong> Long-lasting manicures.
          </p>
        </div>
        <div style={imageStyle}>
          <img
            src="https://elanbeauty.in/wp-content/uploads/2024/05/32a00240f93689cfe1ae42e43662aac1-1024x712.jpeg"
            alt="Why Choose Us"
            style={imgStyle}
          />
        </div>
      </div>

      {/* Testimonials */}
      <div style={sectionStyle("#fffdf2", false)}>
        <div style={textStyle}>
          <h2 style={headingStyle}>
            TESTIMONIALS
            <span style={headingUnderline}></span>
          </h2>
          <p>
            “From the moment I entered E’LAN, I was greeted by a team of skilled
            stylists ready to work their magic. The consultation was detailed,
            ensuring my vision was understood. The service itself was precise,
            leaving my hair transformed and my skin recharged.”
          </p>
          <p>
            Beauty is just one piece. Let’s build your whole self-love puzzle.
          </p>
        </div>
        <div style={imageStyle}>
          <img
            src="https://elanbeauty.in/wp-content/uploads/2024/05/Rectangle-6.png"
            alt="Customer"
            style={imgStyle}
          />
        </div>
      </div>

      {/* Tattoo */}
      <div style={sectionStyle("#eefdf7", true)}>
        <div style={textStyle}>
          <h2 style={headingStyle}>
            PERMANENT MAKEUP & TATTOO
            <span style={headingUnderline}></span>
          </h2>
          <p>
            Tattoos etch stories not just on skin but also on your soul. Our
            skilled Vietnamese artists ensure designs that match your vision.
          </p>
        </div>
        <div style={imageStyle}>
          <img
            src="https://elanbeauty.in/wp-content/uploads/2024/05/New-Project-1-772x1024.jpg"
            alt="Tattoo Artist"
            style={imgStyle}
          />
        </div>
      </div>

      {/* Services */}
      <div style={sectionStyle("#fff7f0", false)}>
        <div style={textStyle}>
          <h2 style={headingStyle}>
            OUR SERVICES
            <span style={headingUnderline}></span>
          </h2>
          <p>
            <b>Hair:</b> Chic cuts, vibrant colors, elegant updos. <br />
            <b>Makeup:</b> From subtle to dramatic transformations. <br />
            <b>Nails:</b> Luxurious manicures and pedicures. <br />
            <b>Spa:</b> Massages and body treatments. <br />
            <b>Skin:</b> Radiant facials tailored to your needs. <br />
            <b>Botox:</b> Reduce wrinkles and fine lines. <br />
            <b>Laser:</b> Painless, effective hair removal. <br />
            <b>Foot Massage:</b> Relaxation and circulation boost. <br />
            <b>Waxing:</b> Smooth, painless waxing. <br />
            <b>Academy:</b> Professional beauty training.
          </p>
          <a
            href="#"
            style={btnStyle}
            onMouseEnter={(e) =>
              Object.assign(e.target.style, btnHover)
            }
            onMouseLeave={(e) =>
              Object.assign(e.target.style, btnStyle)
            }
          >
            Learn More
          </a>
        </div>
        <div style={imageStyle}>
          <img
            src="https://elanbeauty.in/wp-content/uploads/2024/05/New-Project-1-772x1024.jpg"
            alt="Our Services"
            style={imgStyle}
          />
        </div>
      </div>
    </>
  );
};

export default Aboutus;
