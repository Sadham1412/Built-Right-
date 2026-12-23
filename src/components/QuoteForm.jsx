
import { useState } from "react";
import { Send } from "lucide-react";
import "./QuoteForm.css";

function QuoteForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you! Your quote request has been submitted.");

    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    });
  };

  return (
    <section className="quote-section" id="quote">
      <div className="quote-container">

        <div className="quote-info">
          <span className="section-tag">LET'S BUILD TOGETHER</span>
          <h2>Request a Free Quote</h2>
          <p>
            Have a construction project in mind?
            Tell us about your requirements.
            Our team will get in touch with you.
          </p>

          <div className="quote-contact">
            <h3>Built Right Construction</h3>
            <p>Professional construction. Trusted results.</p>
          </div>
        </div>

        <form className="quote-form" onSubmit={handleSubmit}>
          <h3>Get Your Project Estimate</h3>

          <div className="form-row">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
            >
              <option value="">Select Service</option>
              <option value="Commercial Construction">Commercial Construction</option>
              <option value="Residential Construction">Residential Construction</option>
              <option value="Industrial Construction">Industrial Construction</option>
              <option value="Renovation">Renovation & Remodeling</option>
            </select>
          </div>

          <textarea
            name="message"
            placeholder="Tell us about your project..."
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Submit Request <Send size={17} />
          </button>
        </form>

      </div>
    </section>
  );
}

export default QuoteForm;
