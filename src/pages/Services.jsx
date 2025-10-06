import React, { useEffect } from 'react'

const Services = () => {
    useEffect(() => {
            document.title = "Services | Elan Beauty Salon"; // ✅ Title changes here
          }, []);
  return (
   <>
   <section className="contact-banner" style={{ margin: 0, padding: 0 }}>
  <img
    src="https://milanonailspamansfield.com/wp-content/uploads/2024/10/snapedit_1728462929803.png"
    alt=""
  />
</section>

   
   <section className="home-4">
  <div className="container">
    <div className="section-header clearfix" style={{ margin: "30px 0 20px" }}>
      <span>Our Prices</span>
      <h2>Popular Service Offers</h2>
    </div>
    <h2>ARTIFICIAL NAILS</h2>
    <div className="row service-price-items">
      <div className="col-md-4 col-12  item-1">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">
                Acrylic Full Set With Regular Polish
              </p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$41.2+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$40+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                Acrylic Full Set with Regular Polish is a nail enhancement
                service where acrylic is applied to the natural nails or
                extensions, followed by regular nail polish. While this option
                provides strength and durability, regular polish is less
                long-lasting and more prone to chipping compared to gel polish.
                For a longer-lasting, high-shine, and chip-resistant finish, we
                recommend choosing Acrylic Full Set with Gel Polish instead.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-2">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">
                Acrylic Refill With Regular Polish
              </p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$30.9+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$30+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                Acrylic Refill with Regular Polish is a nail maintenance service
                where the grown-out area is filled with fresh acrylic, followed
                by regular nail polish. While this helps maintain the strength
                of the nails, regular polish is more prone to chipping and
                doesn’t last as long as gel polish.
              </p>
              <p>
                For a longer-lasting, high-shine, and chip-resistant finish, we
                recommend choosing Acrylic Refill with Gel Polish instead
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-3">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">
                Acrylic Full Set With Gel Polish
              </p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$53.56+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$52+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                Acrylic Full Set with Gel Polish is a nail enhancement service
                where acrylic is applied to the natural nails or extensions,
                followed by gel polish for a long-lasting, glossy, and
                chip-resistant finish. Unlike regular polish, gel polish dries
                instantly under UV/LED light, eliminating the need for air
                drying and reducing waiting time. This option combines the
                strength of acrylic with the durability and shine of gel polish,
                providing a flawless and professional look that lasts for weeks.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-4">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">
                Acrylic Refill With Gel Polish
              </p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$43.26+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$42+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                Acrylic Refill with Gel Polish is a nail maintenance service
                where the grown-out area is filled with fresh acrylic, followed
                by gel polish for a long-lasting, glossy, and chip-resistant
                finish. Unlike regular polish, gel polish dries instantly under
                UV/LED light, eliminating the need for air drying and reducing
                waiting time. This option helps maintain the strength of acrylic
                nails while ensuring a durable and polished look.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-5">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">UV Gel Full Set</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$72.1+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$70+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                UV Gel Full Set with Gel Polish Included is a nail enhancement
                service where UV gel is applied to strengthen and extend the
                nails, followed by gel polish for a long-lasting, glossy finish.
                This option provides durability, a natural look, and
                chip-resistant color that lasts weeks without fading.
              </p>
              <p>
                Unlike acrylic, UV gel is more flexible, lightweight, and less
                damaging to the natural nails. It adheres smoothly without the
                need for harsh chemicals or strong odors, making it a healthier
                and more comfortable option. Additionally, UV gel is less prone
                to lifting and provides a more natural feel while still offering
                strength and durability. For clients looking for a nail
                enhancement that protects their natural nails while maintaining
                a flawless, long-lasting finish, UV Gel is the superior choice.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-6">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">UV Gel Refill</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$49.44+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$48+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                UV Gel Refill with Gel Polish Included is a maintenance service
                where the grown-out area of UV gel nails is filled with fresh
                gel, followed by gel polish for a smooth, long-lasting, and
                glossy finish. Unlike acrylic, UV gel is more flexible,
                lightweight, and less damaging to the natural nails. It provides
                a healthier alternative while maintaining durability and a
                natural feel. This service helps preserve the strength and
                beauty of the nails while ensuring vibrant, chip-resistant color
                that lasts for weeks without fading.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-7">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">
                Dipping Full Set (with Tips)
              </p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$53.56+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$52+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                Dipping Full Set with Tips is a nail enhancement service where
                nail tips are added to extend the natural nails, followed by a
                dip powder application for strength and durability. This method
                provides a lightweight, natural feel with a long-lasting,
                chip-resistant finish. Unlike acrylic, dipping powder does not
                require harsh chemicals or UV light, making it a healthier
                option for nail enhancement.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-8">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header"> Dipping Overlay</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$47.38+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$46+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                Dipping Overlay is a nail enhancement service where dip powder
                is applied directly onto the natural nails without extensions.
                This method adds strength and durability while maintaining a
                lightweight and natural feel. Unlike acrylic, dipping powder
                does not require harsh chemicals or UV light, making it a
                healthier alternative for natural nail protection. It provides a
                long-lasting, chip-resistant finish with a smooth and polished
                look.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-9">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">
                Dipping Overlay With Take-Off Color
              </p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$53.56+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$52+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                Dipping Overlay with Take-Off Color is a nail enhancement
                service where the old dip powder color is removed before
                applying a fresh layer of dip powder directly onto the natural
                nails. This method strengthens the nails while maintaining a
                lightweight and natural feel. Unlike acrylic, dipping powder
                does not require harsh chemicals or UV light, making it a
                healthier option. It provides a long-lasting, chip-resistant
                finish with a smooth and polished look.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-10">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Ombre Full Set</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$72.1+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$70+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-11">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Ombre Refill</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$66.95+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$65+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-12">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Add Gel Color</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$12.36</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$12</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
    </div>
    <h2>Manicure</h2>
    <div className="row service-price-items">
      <div className="col-md-4 col-12  item-1">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header"> Basic Manicure</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$26.78+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$26+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                A Basic Manicure is a fundamental nail care service that
                includes soaking hands in warm water, trimming and shaping
                nails, cuticle cleaning and care, a massage with lotion,
                followed by a warm towel wrap, and regular polish application,
                keeping nails clean, healthy, and well-groomed.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-2">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header"> Gel Manicure</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$39.14+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$38+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                A Gel Manicure is a professional nail care service that includes
                soaking hands in warm water, trimming and shaping nails, cuticle
                cleaning and care, a relaxing massage with lotion, followed by a
                warm towel wrap, and the application of gel polish. The gel
                polish is cured under a UV LED lamp, resulting in a durable,
                glossy finish that lasts longer than regular polish without
                chipping or smudging.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-3">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header"> Gel Manicure with French</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$46.35+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$45+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                A Gel Manicure with French is a professional nail care service
                that includes soaking hands in warm water, trimming and shaping
                nails, cuticle cleaning and care, a relaxing massage with
                lotion, followed by a warm towel wrap, and then the application
                of gel polish. This service features the classic French tip
                design, with the nail tips painted in a crisp white or a soft,
                natural shade. The gel polish is cured under a UV or LED lamp,
                resulting in a long-lasting, glossy, and elegant finish.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-4">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header"> Spa Manicure</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$43.26+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$42+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
    </div>
    <h2>Pedicure</h2>
    <div className="row service-price-items">
      <div className="col-md-4 col-12  item-1">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Basic Pedicure</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$37.08+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$36+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                <em>
                  (Est. 30min for Regular Polish)
                  <br />
                  (Est. 35min for Gel Polish)
                </em>
                <br />
                * Trim/File
                <br />
                * Cutide Cut
                <br />
                * Cooling Scrub Massage
                <br />
                ** Feet Scrub
                <br />
                * Mango lotion Massage
                <br />
                (Extra $5 For Callus Remover)
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-2">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Premium Spa Pedicure</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$47.38+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$46+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                <em>
                  (Est. 35min for Regular Polish)
                  <br />
                  (Est. 40min for Gel Polish){" "}
                </em>
                <br />
                * Trim/File
                <br />
                * Cuticle Cut
                <br />
                * Callus Treatment
                <br />
                * Ice Scrub Massage
                <br />
                * Melon Cooling Mask With Steamy
                <br />
                * Towel Wrapped
                <br />* Mango Lotion Reflexology
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-3">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Deluxe Pedicure</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$57.68+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$56+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                <em>
                  (Est. 45min for Regular Polish)
                  <br />
                  (Est. 50min for Gel Polish)
                </em>
                <br />
                * Trim/File
                <br />
                * Cuticle Cut
                <br />
                * Callus Treatment
                <br />
                * Lavender Feet Scrub
                <br />
                * Towel Wrapped
                <br />
                * Paraffin Feet Mask
                <br />
                * Melon Cooling Mask With Steamy
                <br />* Hot Oil Massage &amp; Reflexology
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-4">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">
                Herbal Spa Treatments Pedicure
              </p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$52.53+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$51+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                <em>
                  (Est. 40min for Regular Polish)
                  <br />
                  (Est. 45min for Gel Polish)
                </em>
                <br />
                <strong>PICK A HERBAL SCENT:</strong>
                <br />
                – Energizing Peppermint Leaf
                <br />
                – Refreshing Tea Tree
                <br />
                – Renewing Rose
                <br />
                – Relaxing Lavender
                <br />
                – Migraine Relief Lemon Grass
                <br />
                – Sweet Passion Fruit
                <br />
                – Stimulating Rosemary
                <br />
                – Cool Burst For Men
                <br />
                <strong>THE PERFECT TREATMENT:</strong>
                <br />
                – Trim/File
                <br />
                – Cuticle Cut
                <br />
                – Callus Treatment
                <br />
                – Herbal Scrub Gel
                <br />
                – Smoothing herbal Mask with Steamy Hot Towel
                <br />
                Wrapped Massage whit Herbal Lotion Reflexology
                <br />– ADD Paraffin : Extra $6
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-5">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Milano Natural Pedicure</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$57.68+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$56+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                <em>
                  (Est. 45min for Regular Polish)
                  <br />
                  (Est. 50min for Gel Polish)
                </em>
                <br />
                * Trim/File
                <br />
                * Cuticle Cut
                <br />
                * Honey Scrub with Fresh Lemon
                <br />
                * Towel wrapped
                <br />
                * Soften dry, calloused skin and
                <br />
                Restore skin with Honey set Treatment
                <br />
                smoothers dry skin
                <br />
                * Callus remover
                <br />
                * Paraffin wax
                <br />* Massage &amp; Honey
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-6">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Miracle Spa Pedicure</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$67.98+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$66+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                <em>
                  (Est. 55min for Regular Polish)
                  <br />
                  (Est. 60min for Gel Polish)
                </em>
                <br />
                Immerse yourself in the ultimate relaxing pedicure
                <br />
                – Trim/File
                <br />
                – Cuticle Cut
                <br />
                – Honey Scrub with Fresh Orange
                <br />
                – Hot stones application
                <br />
                – Towel wrapped
                <br />
                – Soften dry, callus skin and
                <br />
                Restore skin with Honey set
                <br />
                Treatment smoothers dry skin
                <br />
                – Candle Massage
                <br />
                – Callus remover
                <br />
                – Massage &amp; Honey
                <br />– Heel Cream Treatment
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-7">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Heavenly Pedicure</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$87.55+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$85+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                <em>
                  (Est. 60min for Regular Polish)
                  <br />
                  (Est. 65min for Gel Polish)
                </em>
                <br />
                <strong>COLLAGEN REFRESHMENT</strong> that focusing on tired
                <br />
                feet that need to be refreshed. Fresh treatment is
                <br />
                great for dehydrated skin, reduces swelling and puffiness,
                <br />
                help combat premature aging skin as well as soothes
                <br />
                irritation. Enjoy the benefits of nature in the cucumber
                <br />
                sugar scrub exfoliation.
                <br />
                – Warm herbal neck wrap pack &amp; shoulder wrap
                <br />
                – Anti-Bacterial soak. Pumice stone foot scrub
                <br />
                – Treatment premium soaks with FRESH milk Bath
                <br />
                – Cleaning, shaping, cuticle care.
                <br />
                – Callus smoothing
                <br />
                – FRESH treatment &amp; Organic treatment
                <br />
                sugar scrubs with RAW Honey
                <br />
                – Collagen mask with FRESH
                <br />
                treatment wrap
                <br />
                – Hot stone
                <br />
                – Paraffin wax
                <br />– Polish to finish
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-8">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Mystic 24k Gold Pedicure</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$97.85+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$95+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                <em>
                  (Est. 65min for Regular Polish)
                  <br />
                  (Est. 70min for Gel Polish)
                </em>
                <br />
                Is the best and professional pedicure skincare line that brings
                <br />
                the quality &amp; efficacy of a facial care to premium products
                <br />
                developed specifically for hands and feet.
                <br />
                – Warm herbal neck wrap pack &amp; shoulder wrap
                <br />
                – Bomb Spa with golden soothing soaks
                <br />
                – Anti-Bacterial soak. Pumice stone foot scrub
                <br />
                – 24K Gold soothing moisture mask with Wrap
                <br />
                – FRESH milk Bath
                <br />
                – Cleaning, shaping, cuticle care.
                <br />
                – Callus smoothing
                <br />
                – FRESH Lemon and Orange Organic
                <br />
                treatment with 24K gold sugar scrubs
                <br />
                – Paraffin wax
                <br />
                – Hot Massage Candle Wax
                <br />
                – Massage with Hot Stones and Oil Treatments
                <br />– Polish to finish
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <h2>PERMANENT MAKEUP</h2>
    <div className="row service-price-items">
      <div className="col-md-4 col-12  item-1">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Ombré Powder Brows</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$618</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$600</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                <strong>40% OFF for First Time Clients!</strong>
                <br />
                <strong>After Discount:</strong>Normal: <strong>$370.8</strong>{" "}
                – Cash: <strong>$349.2</strong>
                <br />
                Session 1: 120 min
                <br />
                Session 2: 45 min
                <br />
                Eyebrow Shading is a semi-permanent makeup technique that
                creates a soft, powdered effect, resembling filled-in brows.
                It’s ideal for those wanting fuller, more defined eyebrows with
                a natural gradient. Unlike microblading, shading uses a tattoo
                machine to apply tiny pigment dots, making it long-lasting and
                suitable for all skin types.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-2">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Brows Touch Up</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>Free</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>Free</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                Brows Touch-Up is the second session of the Ombré Powder Brows
                treatment, performed after the initial healing process. This
                session, which takes approximately 45 minutes, is free of charge
                as it is already included in the initial payment. The touch-up
                helps refine the shape, enhance the color, and ensure
                long-lasting, even results for a flawless finish.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-3">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Lip Blushing</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$618</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$600</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                <strong>40% OFF for First Time Clients!</strong>
                <br />
                <strong>After Discount:</strong>Normal: <strong>$370.8</strong>{" "}
                – Cash: <strong>$349.2</strong>
                <br />
                Lip Blushing is a semi-permanent cosmetic tattoo technique that
                enhances the natural color, shape, and definition of the lips.
                Using a machine to deposit pigment, this procedure creates a
                soft, tinted effect that mimics a natural lip stain, correcting
                uneven tones and giving the lips a more youthful, refreshed
                look. Unlike traditional lipstick, Lip Blushing provides a
                long-lasting, smudge-proof color that gradually fades over 2-3
                years with proper care.
              </p>
              <p>
                This service is completed in two sessions:
                <br />
                • The first session takes approximately 120 minutes, where the
                initial shape and color are applied.
                <br />• The second session (touch-up), done after the healing
                process, takes around 60 minutes to enhance the color and ensure
                long-lasting, even results.
              </p>
              <p>
                The touch-up session is included in the initial price to perfect
                the final look.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-4">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Lip Touch Up</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>Free</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>Free</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                Lip Touch-Up is the second session of the Lip Blushing
                treatment, performed after the initial healing process. This
                session, which takes approximately 60 minutes, helps enhance the
                color, refine the shape, and ensure even pigment retention for
                long-lasting results.
              </p>
              <p>
                The touch-up is included in the initial price and is essential
                for achieving a flawless, natural-looking finish that lasts 2-3
                years with proper care.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <h2>Waxing</h2>
    <div className="row service-price-items">
      <div className="col-md-4 col-12  item-1">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Threading Eye Brows</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$18.54+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$18+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-2">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Eye Brows</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$13.39+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$13+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-3">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Eye Brows, Lip, Chin</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$36.05+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$35+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-4">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header"> Full Arm</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$38.11+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$37+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-5">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header"> Back</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$46.35+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$45+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-6">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Under Arm</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$25.75+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$25+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-7">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header"> Half Leg</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$46.35+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$45+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-8">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header"> Brazilian</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$66.95+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$65+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-9">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Lip</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$11.33+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$11+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-10">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Chin</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$12.36+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$12+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-11">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Full Face</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$43.26+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$42+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-12">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Half Arm</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$25.75+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$25+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-13">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Chest</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$46.35+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$45+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-14">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header"> Full Leg</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$72.1+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$70+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-15">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Bikini</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$41.2+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$40+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
    </div>
    <h2>Eyelash Extensions</h2>
    <div className="row service-price-items">
      <div className="col-md-4 col-12  item-1">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Hybrid Eyelashes Full Set</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$133.9+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$130+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                Hybrid Eyelashes are a combination of Classic and Volume lash
                extensions, offering a balanced, textured look with both natural
                and voluminous effects.
              </p>
              <p>
                🔹 What Makes Hybrid Lashes Special?
                <br />
                A mix of single lash extensions (Classic) and handmade lash fans
                (Volume).
                <br />
                Provides a natural yet fuller appearance.
                <br />
                Ideal for those who want more density than Classic lashes but
                less drama than Volume lashes.
                <br />
                🔹 Benefits of Hybrid Lashes:
                <br />
                ✅ Customizable for different eye shapes.
                <br />
                ✅ Offers a wispy, soft, and textured effect.
                <br />
                ✅ Great for clients with sparse natural lashes, adding volume
                without looking too heavy.
                <br />✅ Suitable for both everyday wear and special occasions.
              </p>
              <p>
                🔹 How to Maintain Hybrid Lashes:
                <br />
                ✔️ Avoid water and steam for 24-48 hours after application.
                <br />
                ✔️ Use oil-free makeup remover.
                <br />
                ✔️ Gently brush with a spoolie daily.
                <br />
                ✔️ Avoid rubbing or pulling the lashes to prolong retention.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-2">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Hybrid Eyelashes Re-fill</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$87.55+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$85+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                ✨ Hybrid Eyelashes Refill – Keep Your Lashes Looking Fresh! ✨
              </p>
              <p>
                🔹 Why Get a Refill?
                <br />
                ✅ Maintains the fullness and shape of your hybrid lashes.
                <br />
                ✅ Replaces lost extensions for a consistently flawless look.
                <br />✅ Saves time and money compared to a full set.
              </p>
              <p>
                💡 How Often?
                <br />
                For the best results, schedule a refill every 2-3 weeks to keep
                your lashes looking lush and voluminous.
              </p>
              <p>
                🔹 Lash Care Tips for Longer Retention:
                <br />
                ✔️ Avoid oil-based products around the eyes.
                <br />
                ✔️ Brush your lashes daily with a clean spoolie.
                <br />
                ✔️ Sleep on a silk pillowcase to reduce friction.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-3">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Volume Eyelashes Full Set</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$144.2+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$140+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                Volume Eyelashes are a lash extension technique that adds
                multiple lightweight lash fans to each natural lash, creating a
                fuller, fluffier look.
              </p>
              <p>
                🔹 Types of Volume Lashes:
                <br />
                2D – 3D Volume: Natural yet enhanced (2-3 lashes per natural
                lash).
                <br />
                4D – 6D Volume: More dramatic and voluminous (4-6 lashes per
                natural lash).
                <br />
                Mega Volume (7D – 10D+): Ultra-dense, bold, and glamorous.
                <br />
                🔹 Benefits:
                <br />
                ✅ Fuller and more defined lashes.
                <br />
                ✅ Lightweight and comfortable.
                <br />
                ✅ No need for mascara.
                <br />✅ Long-lasting with proper care.
              </p>
              <p>
                🔹 Aftercare Tips:
                <br />
                ✔️ Avoid water and steam for 24-48 hours.
                <br />
                ✔️ Use oil-free makeup remover.
                <br />
                ✔️ Brush daily to maintain shape.
                <br />
                ✔️ Avoid rubbing your eyes.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-4">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Volume Eyelashes Re-fill</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$97.85+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$95+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                ✨ Volume Eyelashes Refill – Keep Your Lashes Full &amp; Fluffy!
                ✨
              </p>
              <p>
                🔹 Why Do You Need a Refill?
                <br />
                ✅ Maintains the bold, voluminous look of your lashes.
                <br />
                ✅ Fills in gaps from natural lash shedding.
                <br />✅ Saves time and keeps your lashes looking flawless
                without a full set.
              </p>
              <p>
                💡 How Often?
                <br />
                To keep your volume lashes looking their best, schedule a refill
                every 2-3 weeks.
              </p>
              <p>
                🔹 Pro Tips for Longer Lash Retention:
                <br />
                ✔️ Avoid oil-based makeup and skincare near your eyes.
                <br />
                ✔️ Gently brush your lashes daily to prevent tangling.
                <br />
                ✔️ Sleep on a silk pillowcase to reduce shedding and friction.
                <br />
                ✔️ Keep your lashes dry for the first 24-48 hours after
                application.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-5">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Singel Eyelashes Full-set</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$100.94+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$98+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                Single Eyelashes, also known as Classic Lash Extensions, are a
                lash technique where one single extension is applied to each
                natural lash, creating a natural and elegant look.
              </p>
              <p>
                🔹 What Makes Single Lashes Special?
                <br />
                1:1 application – one extension per natural lash.
                <br />
                Enhances length, curl, and slight volume while keeping a soft,
                natural effect.
                <br />
                Best for those who want a subtle, mascara-like finish.
                <br />
                🔹 Benefits of Single Lashes:
                <br />
                ✅ Lightweight and comfortable for everyday wear.
                <br />
                ✅ Perfect for a natural and elegant look.
                <br />
                ✅ Ideal for clients with healthy, full natural lashes.
                <br />✅ Long-lasting with proper care (typically 4-6 weeks).
              </p>
              <p>
                🔹 How to Maintain Single Lashes:
                <br />
                ✔️ Avoid water and steam for 24-48 hours after application.
                <br />
                ✔️ Use oil-free products to prevent lash adhesive breakdown.
                <br />
                ✔️ Brush gently with a spoolie to keep lashes neat.
                <br />
                ✔️ Schedule regular touch-ups every 2-3 weeks to maintain
                fullness.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-6">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Singel Eyelashes Re-fill</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$66.95+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$65+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                ✨ Single Eyelashes Refill – Keep Your Natural Glam Looking
                Fresh! ✨
              </p>
              <p>
                🔹 Why Get a Refill?
                <br />
                ✅ Restores the seamless, natural lash look.
                <br />
                ✅ Fills in gaps from natural lash shedding.
                <br />✅ Extends the longevity of your lash set without needing
                a full application.
              </p>
              <p>
                💡 How Often?
                <br />
                For the best results, schedule a refill every 2-3 weeks to
                maintain a flawless, natural appearance.
              </p>
              <p>
                🔹 Lash Care Tips for Better Retention:
                <br />
                ✔️ Avoid oil-based makeup removers and skincare.
                <br />
                ✔️ Brush your lashes daily with a clean spoolie.
                <br />
                ✔️ Avoid rubbing or pulling on your lashes.
                <br />
                ✔️ Keep them dry for 24-48 hours after your appointment.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-7">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Eyelash Extension Removal</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$25.75+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$25+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                ✨ Eyelash Extension Removal – Safe &amp; Gentle Take Off! ✨
              </p>
              <p>
                🔹 Why Get a Professional Lash Removal?
                <br />
                ✅ Prevents damage to your natural lashes.
                <br />
                ✅ Uses a gentle, specialized remover for a pain-free
                experience.
                <br />✅ Ensures a clean and healthy lash line for future
                applications.
              </p>
              <p>
                💡 When Should You Remove Your Lashes?
                <br />
                ✔️ If your lash extensions have grown out unevenly.
                <br />
                ✔️ If you want a fresh new set.
                <br />
                ✔️ If you’re taking a break from extensions.
              </p>
              <p>
                🔹 Aftercare Tips Post-Removal:
                <br />
                ✔️ Keep your lashes hydrated with a lash serum.
                <br />
                ✔️ Avoid rubbing your eyes to prevent irritation.
                <br />
                ✔️ Let your natural lashes rest before applying a new set.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <h2>Additional Services</h2>
    <div className="row service-price-items">
      <div className="col-md-4 col-12  item-1">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header"> Nail Design</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$5.15+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$5+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-2">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header"> Polish Change (Regular)</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$18.54+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$18+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-3">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Cut Down w/ Shape (extra)</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$5.15+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$5+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-4">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">
                {" "}
                French American Tip (extra)
              </p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$10.3+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$10+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-5">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header"> Nail Repair (each)</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$5.15+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$5+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-6">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header"> Gel Polish Change</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$25.75+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$5+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-7">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">
                Acrylic/Gel UV/Dipping Removal
              </p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$15.45+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$15+</span>
              </span>
            </div>
            <div className="service-price-descr">
              <p>
                Acrylic/Gel UV/Dipping Removal is a professional nail service to
                safely remove acrylic, UV gel, or dipping powder without
                damaging the natural nails. The process involves soaking, gentle
                filing, and buffing to ensure a smooth and healthy nail surface.
                This service is recommended to prevent nail weakening and to
                maintain nail health after enhancement removal.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-8">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">Nail Shape</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$5.15+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$5+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
    </div>
    <h2>KIDS MANI/PEDI (UNDER AGE 12)</h2>
    <div className="row service-price-items">
      <div className="col-md-4 col-12  item-1">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">KIDS MANICURE</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$18.54+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$18+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-2">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">KIDS GEL MANICURE</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$28.84+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$28+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-3">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">KIDS PEDICURE</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$28.84+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$28+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-4">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">KIDS GEL PEDICURE</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$37.08+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$36+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-5">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">POLISH CHANGE</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$12.36+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$12+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
      <div className="col-md-4 col-12  item-6">
        <div className="service-price-item">
          <div className="service-price-info">
            <div className="service-price-title">
              <p className="service-price-header">POLISH GEL CHANGE</p>
              <span className="service-price-dots" />
              <span className="price-service price1">
                <span className="first">Normal</span>
                <span>$22.66+</span>
              </span>
              <span className="price-service price2">
                <span className="first">Cash</span>
                <span>$22+</span>
              </span>
            </div>
            <div className="service-price-descr"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

   </>
  )
}

export default Services