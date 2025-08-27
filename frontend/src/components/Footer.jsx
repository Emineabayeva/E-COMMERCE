import React from 'react'

function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="foot">
          <div className="footer-content ">
            <div className="footer-left">
              <img
                src="/images/footer/Screenshot_2025-02-01_165900-removebg-preview (1).png"
                alt=""
                className="footer-logo"
              />
              <p>
                Nature-inspired supplier of all organic and fresh produce for <br />
                all your daily needs.
              </p>

              <form className="subscribe-btn">
                <input type="email" placeholder="Subscribe now" />
              </form>
            </div>
          </div>

          <div className="umumiDiv">
            <div className="footer-middle">
              <div className="footer-column foot-column">
                <h3>Products</h3>
                <ul>
                  <li><a href="#">Face Creams</a></li>
                  <li><a href="#">Bath Bombs</a></li>
                  <li><a href="#">Face Tonics</a></li>
                </ul>
              </div>
              <div className="footer-column foot-column">
                <h3>Company</h3>
                <ul>
                  <li><a href="#">Our Story</a></li>
                  <li><a href="#">Careers</a></li>
                  <li><a href="#">FAQ Page</a></li>
                  <li><a href="#">Terms Page</a></li>
                </ul>
              </div>
              <div className="footer-column foot-column">
                <h3> Social Media</h3>
                <ul>
                  <li><a href="#">Facebook</a></li>
                  <li><a href="#">Twitter</a></li>
                  <li><a href="#">Instagram</a></li>
                  <li><a href="#">Pinterest</a></li>
                </ul>
              </div>
            </div>

            <div className="footer-right ">
              <div className="footer-column footer-list">
                <h3>Account</h3>
                <ul>
                  <li><a href="#"> Track your order</a></li>
                  <li><a href="#"> Return Item</a></li>
                  <li><a href="#">Your account</a></li>
                </ul>
              </div>
              <div className="footer-column foot-icon">
                <h3>Payment Method</h3>
                <div className="payment-icons">
                  <div className="icons1">
                    <img src="./public/images/icons/icon1.svg" alt="Visa" />
                    <img src="./public/images/icons/icon2.svg" alt="PayPal" />
                    <img src="./public/images/icons/icon3.svg" alt="MasterCard" />
                  </div>

                  <div className="icons2">
                    <img src="./public/images/icons/icon4.svg" alt="American Express" />
                    <img src="./public/images/icons/icon5.svg" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="bottom-tex">
            <p>Neuron, 2025®.</p>
          </div>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">FAQs</a>
            <a href="#">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
