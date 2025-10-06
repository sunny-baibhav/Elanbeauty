import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const SocialMedia = () => {
    useEffect(() => {
            document.title = "Social-Media | Elan Beauty Salon"; // ✅ Title changes here
          }, []);
  const navigate = useNavigate();

  return (
    <>
      <div className="social-wrapper" style={{ position: "relative", overflow: "hidden" }}>
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="background-video"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "blur(8px) brightness(0.7)",
            zIndex: -1,
          }}
        >
          <source src="/3971844-hd_1920_1080_25fps.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="social-container" style={{ position: "relative", zIndex: 2 }}>
          {/* Back Button */}
          <button
            onClick={() => navigate("/")}
            style={{
              margin: "20px 0",
              padding: "10px 20px",
              backgroundColor: "#ff4081",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            ← Back to Home
          </button>

          <div className="social-header">
            <img
              src="https://milanonailsalon.com/wp-content/uploads/2025/01/milano-nail-spa-scaled-1.jpg"
              alt=""
              style={{
                borderRadius: "15px",
                maxWidth: "100%",
                boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
              }}
            />
          </div>

          <div className="social-body" style={{ textAlign: "center", margin: "20px 0" }}>
            <h2 style={{ color: "#fff" }}>Connect with us on social media</h2>
            <p style={{ color: "#ddd" }}>
              Follow us and get updates delivered to your favorite social media channel.
            </p>
          </div>

          <div className="social-content">
            <div className="item globe">
              <a href="https://milanonailsalon.com">
                <div className="icon">
                  <i className="fa-solid fa-globe" />
                </div>
                <div className="info">
                  <h3>Visit us online</h3>
                  <p>Elan Beauty Salon</p>
                </div>
              </a>
            </div>
            <div className="item google">
              <a href="https://g.page/r/CW8i3wTe70AXEAg/review">
                <div className="icon">
                  <i className="fa-brands fa-google" />
                </div>
                <div className="info">
                  <h3>Google Review</h3>
                  <p>Review us on Google</p>
                </div>
              </a>
            </div>
            <div className="item facebook">
              <a href="https://www.facebook.com/milanonailsalonmansfieldcenter">
                <div className="icon">
                  <i className="fa-brands fa-facebook-f" />
                </div>
                <div className="info">
                  <h3>Facebook</h3>
                  <p>Become a fan</p>
                </div>
              </a>
            </div>
            <div className="item instagram">
              <a href="https://www.instagram.com/milanonailsalonmansfield/">
                <div className="icon">
                  <i className="fa-brands fa-instagram" />
                </div>
                <div className="info">
                  <h3>Instagram - Elan Beauty Salon</h3>
                </div>
              </a>
            </div>
            <div className="item instagram">
              <a href="https://www.instagram.com/milano.lash.brows">
                <div className="icon">
                  <i className="fa-brands fa-instagram" />
                </div>
                <div className="info">
                  <h3>Instagram - MILANO Lash &amp; permanent makeup</h3>
                </div>
              </a>
            </div>
            <div className="item messenger">
              <a href="https://m.me/milanonailsalonmansfieldcenter">
                <div className="icon">
                  <i className="fa-brands fa-facebook-messenger" />
                </div>
                <div className="info">
                  <h3>Messenger</h3>
                  <p>Get in touch</p>
                </div>
              </a>
            </div>
            <div className="item yelp">
              <a href="https://www.yelp.com/biz/milano-nail-salon-mansfield-center-mansfield-center-2">
                <div className="icon">
                  <i className="fa-brands fa-yelp" />
                </div>
                <div className="info">
                  <h3>Yelp</h3>
                  <p>Review us</p>
                </div>
              </a>
            </div>
          </div>

          {/* Share Section */}
          <div className="button-share">
            <div className="icon-share">
              <i className="fa-solid fa-share-nodes" />
            </div>
            <div className="text-share">Share this page</div>
            <div className="fixed-blur-bgd">
              <div className="chat is-visible">
                <div className="fab-body">
                  <div className="icon-fab-close">
                    <i className="fa-solid fa-x" />
                  </div>
                  <div className="fab-header" style={{ color: "black" }}>
                    Share page
                  </div>
                  <ul className="ssk-block ssk-md">
                    <li className="fb">
                      <div className="icon">
                        <i className="fa-brands fa-facebook-f" />
                      </div>
                      <a
                        href="https://www.facebook.com/sharer/sharer.php?u=https://milanonailsalon.com/"
                        target="_blank"
                        rel="noreferrer"
                        className="ssk ssk-text ssk-facebook"
                      >
                        Facebook
                      </a>
                    </li>
                    <li className="tw">
                      <div className="icon">
                        <i className="fa-brands fa-twitter" />
                      </div>
                      <a
                        href="https://twitter.com/intent/tweet?url=https://milanonailsalon.com/&text=Check out Elan Beauty Salon!"
                        target="_blank"
                        rel="noreferrer"
                        className="ssk ssk-text ssk-twitter"
                      >
                        Twitter
                      </a>
                    </li>
                    <li className="wa">
                      <div className="icon">
                        <i className="fa-brands fa-whatsapp" />
                      </div>
                      <a
                        href="https://api.whatsapp.com/send?text=Check out Elan Beauty Salon! https://milanonailsalon.com/"
                        target="_blank"
                        rel="noreferrer"
                        className="ssk ssk-whatsapp"
                      >
                        Whatsapp
                      </a>
                    </li>
                    <li className="em">
                      <div className="icon">
                        <i className="fa-regular fa-envelope" />
                      </div>
                      <a
                        href="mailto:?subject=Check out Elan Beauty Salon!&body=I thought you might like this: https://milanonailsalon.com/"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Email
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> 
    </>
  );
};

export default SocialMedia;
