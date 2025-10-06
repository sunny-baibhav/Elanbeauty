import React, { useEffect } from 'react'

const Contactus = () => {
  useEffect(() => {
          document.title = "Contact-us | Elan Beauty Salon"; // ✅ Title changes here
        }, []);
  return (
   <>
   <section className="contact-banner" style={{ margin: 0, padding: 0 }}>
  <img
    src="https://milanonailsalon.com/wp-content/uploads/2024/10/11.jpg"
    alt=""
  />
</section>

   <section className="sec-form highlight-left">
  <div className="container">
    <div className="row g-4">
      <div className="col-12 col-lg-7">
        <h3>Elan Beauty Salon | Lash &amp; Permanent Makeup</h3>
        <ul className="info">
          <li>
            <i className="fa-solid fa-house" />
            <p>135E Storrs Rd, Mansfield Center, CT 06250</p>
          </li>
          <li>
            <i className="fa-solid fa-phone" />
            (860) 942-8299{" "}
          </li>
        </ul>
        <p style={{ fontWeight: 700 }}>Hour</p>
        <div className="hour">
          <p>
            Mon-Sat: 10am – 7pm
            <br />
            Sun: 11am – 5pm
          </p>
        </div>
        <div className="map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2977.219490024395!2d-72.2020636231536!3d41.737358371257585!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e66260bca7b641%3A0x1740efde04df226f!2sMILANO%20NAIL%20SALON%20%7C%20Lashes%20%26%20Permanent%20Makeup!5e0!3m2!1sen!2sus!4v1747887526042!5m2!1sen!2sus"
            width={600}
            height={450}
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />{" "}
        </div>
      </div>
      <div className="col-12 col-lg-5">
        <div className="box-form">
          <h4>Write us a message</h4>
          <div
            className="wpcf7 no-js"
            id="wpcf7-f213-p199-o1"
            lang="vi"
            dir="ltr"
          >
            <div className="screen-reader-response">
              <p role="status" aria-live="polite" aria-atomic="true" /> <ul />
            </div>
            <form
              action="/contact/#wpcf7-f213-p199-o1"
              method="post"
              className="wpcf7-form init"
              aria-label="Form liên hệ"
              noValidate="novalidate"
              data-status="init"
            >
              <div style={{ display: "none" }}>
                <input type="hidden" name="_wpcf7" defaultValue={213} />
                <input
                  type="hidden"
                  name="_wpcf7_version"
                  defaultValue="5.7.7"
                />
                <input type="hidden" name="_wpcf7_locale" defaultValue="vi" />
                <input
                  type="hidden"
                  name="_wpcf7_unit_tag"
                  defaultValue="wpcf7-f213-p199-o1"
                />
                <input
                  type="hidden"
                  name="_wpcf7_container_post"
                  defaultValue={199}
                />
                <input
                  type="hidden"
                  name="_wpcf7_posted_data_hash"
                  defaultValue=""
                />
              </div>
              <div className="row">
                <div className="col-12 col-lg-6">
                  <p>
                    <span
                      className="wpcf7-form-control-wrap"
                      data-name="your-name"
                    >
                      <input
                        size={40}
                        className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required"
                        aria-required="true"
                        aria-invalid="false"
                        placeholder="Your Name"
                        defaultValue=""
                        type="text"
                        name="your-name"
                      />
                    </span>
                  </p>
                </div>
                <div className="col-12 col-lg-6">
                  <p>
                    <span
                      className="wpcf7-form-control-wrap"
                      data-name="your-email"
                    >
                      <input
                        size={40}
                        className="wpcf7-form-control wpcf7-text wpcf7-email wpcf7-validates-as-required wpcf7-validates-as-email"
                        aria-required="true"
                        aria-invalid="false"
                        placeholder="Your Email"
                        defaultValue=""
                        type="email"
                        name="your-email"
                      />
                    </span>
                  </p>
                </div>
                <div className="col-12">
                  <p>
                    <span
                      className="wpcf7-form-control-wrap"
                      data-name="subject"
                    >
                      <input
                        size={40}
                        className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required"
                        aria-required="true"
                        aria-invalid="false"
                        placeholder="Subject"
                        defaultValue=""
                        type="text"
                        name="subject"
                      />
                    </span>
                  </p>
                </div>
                <div className="col-12">
                  <p>
                    <span
                      className="wpcf7-form-control-wrap"
                      data-name="message"
                    >
                      <textarea
                        cols={40}
                        rows={10}
                        className="wpcf7-form-control wpcf7-textarea"
                        aria-invalid="false"
                        placeholder="Message"
                        name="message"
                        defaultValue={""}
                      />
                    </span>
                  </p>
                </div>
                <div className="col-12">
                  <p>
                    <input
                      className="wpcf7-form-control has-spinner wpcf7-submit"
                      type="submit"
                      defaultValue="Send a message"
                    />
                  </p>
                </div>
              </div>
              <div className="wpcf7-response-output" aria-hidden="true" />
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

   </>
  )
}

export default Contactus