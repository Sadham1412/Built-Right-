
import "./Partners.css";

function Partners() {

  const partners = [
    "BUILDCORE",
    "SKYLINE",
    "NEXGEN",
    "URBAN EDGE",
    "PROSTRUCT",
    "ARCHITECH"
  ];

  return (
    <section className="partners-section" id="industries">

      <div className="partners-heading">
        <span>OUR TRUSTED PARTNERS</span>
        <h2>Trusted By Industry Leaders</h2>
      </div>

      <div className="partners-container">

        {partners.map((partner, index) => (

          <div className="partner-logo" key={index}>
            {partner}
          </div>

        ))}

      </div>

    </section>
  );
}

export default Partners;
