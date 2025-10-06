import React from 'react'

const Footer = () => {
  return (
   <footer id="footer" className="clearfix">
  <div className="container">
    <div className="row">
      <div className="col-md-6 col-12">
        <div className="top">
          <div className="row g-0 p-0">
            <div className="col-md-5 col-12">
              <img
                src="/E_lan-01-removebg-preview.png"
                alt=""
                style={{ width: "270px", height: "230px" }}
              />
            </div>
            <div className="col-md-3 col-12">
              <ul>
                <li>
                  <a href="/">Elan Beauty Salon</a>
                </li>
                <li>
                  <a href="/our-services">
                    Services
                  </a>
                </li>
                <li>
                  <a href="/aboutus">About Us</a>
                </li>
                <li>
                  <a href="/gallery">Gallery</a>
                </li>
                <li>
                  <a href="/contact-us">Contact</a>
                </li>
              </ul>
            </div>
            <div className="col-md-4 col-12" />
          </div>
        </div>
        <br></br>
        <div className="middle">
          <div className="row g-0 p-0">
            <div className="col-md-4 col-12">
              <h3>ADDRESS</h3>
              <div>
                <p>135E Storrs Rd, Mansfield Center, CT 06250</p>
              </div>
            </div>
            <div className="col-md-4 col-12">
              <h3>PHONE</h3>
              <div>(860) 942-8299</div>
            </div>
            <div className="col-md-4 col-12">
              <h3>BUSINESS HOURS</h3>
              <div>
                <p>
                  Mon-Sat: 10am – 7pm
                  <br />
                  Sun: 11am – 5pm
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="bottom">
          <div className="copyright">
            <div className="copy">
              © Elan Beauty SALON . All Right Reserved.{" "}
            </div>
            <ul className="social">
              <li>
                <a href=" ">
                  <i className="fa-brands fa-facebook-f" />
                </a>
              </li>
              <li>
                <a href=" ">
                  <i className="fa-brands fa-yelp" />
                </a>
              </li>
              <li>
                <a href=" ">
                  <i className="fa-brands fa-google" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      {/* <div className="col-md-6 col-12">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2977.219490024395!2d-72.2020636231536!3d41.737358371257585!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e66260bca7b641%3A0x1740efde04df226f!2sMILANO%20NAIL%20SALON%20%7C%20Lashes%20%26%20Permanent%20Makeup!5e0!3m2!1sen!2sus!4v1747887526042!5m2!1sen!2sus"
          width={600}
          height={450}
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />{" "}
      </div> */}
    </div>
  </div>
</footer>

  )
}

export default Footer