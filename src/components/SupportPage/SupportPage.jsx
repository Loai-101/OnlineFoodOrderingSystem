import './SupportPage.css';

const SupportPage = () => {
  return (
    <div className="support-page-container">
      <div className="support-page-content">
        <h1 className="support-page-title">Support</h1>
        <p className="support-page-subtitle">
          We're here to help you with any questions or concerns
        </p>

        <div className="support-page-sections">
          <section className="support-page-section">
            <h2 className="support-page-section-title">Contact Us</h2>
            <div className="support-page-contact-info">
              <div className="support-page-contact-item">
                <h3 className="support-page-contact-label">Phone</h3>
                <p className="support-page-contact-value">1-800-FOOD-ORDER</p>
              </div>
              <div className="support-page-contact-item">
                <h3 className="support-page-contact-label">Email</h3>
                <p className="support-page-contact-value">support@foodorder.com</p>
              </div>
              <div className="support-page-contact-item">
                <h3 className="support-page-contact-label">Hours</h3>
                <p className="support-page-contact-value">
                  Monday - Friday: 9:00 AM - 6:00 PM<br />
                  Saturday - Sunday: 10:00 AM - 4:00 PM
                </p>
              </div>
            </div>
          </section>

          <section className="support-page-section">
            <h2 className="support-page-section-title">Frequently Asked Questions</h2>
            <div className="support-page-faq">
              <div className="support-page-faq-item">
                <h3 className="support-page-faq-question">How do I place an order?</h3>
                <p className="support-page-faq-answer">
                  Browse our menu, select items you'd like to order, add them to your cart, 
                  and proceed to checkout. You can pay with cash on delivery or card.
                </p>
              </div>
              <div className="support-page-faq-item">
                <h3 className="support-page-faq-question">What are your delivery times?</h3>
                <p className="support-page-faq-answer">
                  Standard delivery time is 30-45 minutes depending on your location and 
                  order size. You'll receive an estimated delivery time at checkout.
                </p>
              </div>
              <div className="support-page-faq-item">
                <h3 className="support-page-faq-question">Can I cancel my order?</h3>
                <p className="support-page-faq-answer">
                  Orders can be cancelled within 5 minutes of placement. After that, 
                  please contact our support team for assistance.
                </p>
              </div>
              <div className="support-page-faq-item">
                <h3 className="support-page-faq-question">Do you offer refunds?</h3>
                <p className="support-page-faq-answer">
                  We offer full refunds for orders that are incorrect, damaged, or 
                  not delivered. Please contact support within 24 hours of delivery.
                </p>
              </div>
            </div>
          </section>

          <section className="support-page-section">
            <h2 className="support-page-section-title">Terms & Conditions</h2>
            <div className="support-page-terms">
              <p className="support-page-terms-text">
                By using our service, you agree to our terms and conditions. 
                All orders are subject to availability. Prices may vary and are 
                subject to change without notice. Delivery fees may apply based 
                on your location.
              </p>
              <p className="support-page-terms-text">
                We reserve the right to refuse service to anyone. All food items 
                are prepared according to standard recipes and may contain allergens. 
                Please inform us of any allergies when placing your order.
              </p>
            </div>
          </section>

          <section className="support-page-section">
            <h2 className="support-page-section-title">Nutritional Information</h2>
            <div className="support-page-nutrition">
              <p className="support-page-nutrition-text">
                Nutritional information for all menu items is available upon request. 
                Please note that nutritional values may vary based on preparation methods 
                and ingredient substitutions. For detailed nutritional information, 
                please contact our support team.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default SupportPage;

