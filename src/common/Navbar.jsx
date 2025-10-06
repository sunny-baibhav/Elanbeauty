import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
      <div id="page" className="site">
        <a className="skip-link screen-reader-text" href="#primary">
          Skip to content
        </a>
        <div className="site-wrapper">
          <header>
            <div className="header-top">
              <div className="text-content">
                (The Best Service Nail Salon. Appointments are Welcome! Online
                Booking is Available Here.)
              </div>
            </div>
            <div className="header-top-logo">
              <div className="container">
                <h1 className="site-title">Elan Beauty</h1>
              </div>
            </div>
            <div id="header">
              <div id="top-bar" className="loading">
                <div className="container-fluid">
                  <div className="top-bar-left clearfix">
                    <div className="row w-100">
                      {/* Logo */}
                      <div className="logo col-md-2 col-12">
                        <Link to="/" id="logo">
                          <img
                            src="/E_lan-02.png"
                            alt="Elan Beautys Logo"
                          />
                        </Link>
                      </div>

                      {/* Menu */}
                      <div className="menu-wrapper col-md-8 col-12">
                        <nav id="menu" className="menu-menu-chinh-container">
                          <ul id="menu-menu-chinh" className="menu menu-main">
                            <li className="menu-item">
                              <Link to="/">Home</Link>
                            </li>
                            <li className="menu-item">
                              <Link to="/aboutus">About us</Link>
                            </li>
                            <li className="menu-item">
                              <Link to="/our-services">
                                Services
                              </Link>
                            </li>
                            <li className="menu-item">
                              <Link to="/gallery">
                                Gallery
                              </Link>
                            </li>
                            <li className="menu-item">
                              <Link to="/our-policy">
                                Policy
                              </Link>
                            </li>
                            <li className="menu-item">
                              <Link to="/contact-us">
                                Contact
                              </Link>
                            </li>
                            <li className="menu-item">
                              <Link to="/social-media">
                                Social
                              </Link>
                            </li>
                            <li className="menu-item">
                              <Link to="/">
                                E-Gift Card
                              </Link>
                            </li>
                            <li className="menu-item">
                              <Link to="/blog">
                                Blog
                              </Link>
                            </li>
                          </ul>
                        </nav>

                        <Link className="responsive-menu-toggle" to="#">
                          <i
                            style={{ fontSize: 25 }}
                            className="fa-solid fa-bars"
                          />
                        </Link>
                      </div>

                      {/* Book Now Button */}
                      <div className="book-btn col-md-2 col-12">
                        <Link to="https://milano.vidobooking.com/?v=1">
                          BOOK NOW
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </header>
        </div>
      </div>
    </>
  )
}

export default Navbar
