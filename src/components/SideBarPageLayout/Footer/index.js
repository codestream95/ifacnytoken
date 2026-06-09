import React from "react";
import "./index.css";
import callisto_badge from "../../../assets/images/callisto-badge-1.png"
import medium from "../../../assets/images/medium.png"
import trushpolit from "../../../assets/images/trushpolit.png"
import coincodex from "../../../assets/images/coincodex.png"

const Footer = () => {
  return (
    <div>
      <section className="partner my-4 SideBarPageFooter">
        <h3 className="text-center font-weight-bold mb-5 ">Product</h3>
        <div className="container">
          <div className="row text-center">
            <div className="col-12 col-md-3">
              <img
                src={callisto_badge}
                className="w-100 product-image"
                alt="img"
                height="130"
              />
            </div>
            <div className="col-12 col-md-3">
              <img
                src={medium}
                className="w-100 product-image"
                alt="img"
                height="130"
              />
            </div>
            <div className="col-12 col-md-3">
              <img
                src={trushpolit}
                className="w-100 product-image"
                alt="img"
                height="130"
              />
            </div>
            <div className="col-12 col-md-3">
              <img
                src={coincodex}
                className="w-100 product-image"
                alt="img"
                height="130"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Footer;
