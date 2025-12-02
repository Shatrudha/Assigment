import React from "react";
import "./Portfolio.css";

export default function Portfolio() {
  const items = [
    { id: 1, img: require("../../assets/images"), title: "Project One" },
    // { id: 2, img: require("../../assets/images/sample2.jpg"), title: "Project Two" },
    // { id: 3, img: require("../../assets/images/sample3.jpg"), title: "Project Three" },
    // { id: 4, img: require("../../assets/images/sample4.jpg"), title: "Project Four" },
  ];

  return (
    <section id="portfolio" className="portfolio10-portfolio container">
      <h2 className="portfolio10-portfolio-title">Portfolio</h2>

      <div className="portfolio10-portfolio-grid">
        {items.map((item) => (
          <div key={item.id} className="portfolio10-portfolio-card">
            <img src={item.img} alt={item.title} />
            <h3 className="portfolio10-portfolio-card-title">{item.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
