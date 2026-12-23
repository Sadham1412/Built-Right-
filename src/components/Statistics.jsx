
import {
  ArrowRight,
  Trophy,
  Building2,
  Users,
  ShieldCheck
} from "lucide-react";

import "./Statistics.css";

function Statistics() {

  const stats = [
    {
      icon: Trophy,
      number: "30+",
      title: "Years of Experience"
    },
    {
      icon: Building2,
      number: "500+",
      title: "Projects Completed"
    },
    {
      icon: Users,
      number: "250+",
      title: "Expert Professionals"
    },
    {
      icon: ShieldCheck,
      number: "100%",
      title: "Safety Commitment"
    }
  ];

  return (
    <section className="statistics-section" id="about">

      <div className="statistics-overlay">

        <div className="statistics-heading">
          <span>BUILDING THE FUTURE</span>

          <h2>
            Let's Build Something
            <br />
            Great Together.
          </h2>

          <p>
            Have a construction project in mind?
            Let's discuss how we can bring your vision to life.
          </p>

          <button
            type="button"
            className="consultation-btn"
            onClick={() => {
              window.location.hash = "quote";
            }}
          >
            Get a Free Consultation
            <ArrowRight size={17} />
          </button>
        </div>

        <div className="statistics-grid">

          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="stat-card" key={index}>
                <Icon size={30} />

                <h3>{item.number}</h3>

                <p>{item.title}</p>
              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}

export default Statistics;
