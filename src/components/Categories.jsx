
import {
  Building2,
  House,
  Cog,
  HardHat
} from "lucide-react";

import "./Categories.css";

function Categories() {

  const categories = [
    {
      icon: Building2,
      title: "Commercial Construction",
      description: "Modern, functional and sustainable spaces."
    },
    {
      icon: House,
      title: "Residential Construction",
      description: "Custom homes built with care and quality."
    },
    {
      icon: Cog,
      title: "Industrial Construction",
      description: "Durable solutions for complex industries."
    },
    {
      icon: HardHat,
      title: "Renovation & Remodeling",
      description: "Transforming spaces with precision."
    }
  ];

  return (
    <section className="categories-section" id="services">

      <div className="categories-container">

        {categories.map((item, index) => {
          const Icon = item.icon;

          return (
            <div className="category-card" key={index}>

              <Icon className="category-icon" size={42} />

              <div className="category-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

            </div>
          );
        })}

      </div>

    </section>
  );
}

export default Categories;
