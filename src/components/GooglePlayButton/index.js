import React from "react";
import google_play from "../../assets/images/google-play.svg"

const GooglePlayButton = () => {
  return (
    <div className="button-wrapper ">
      <a
        className=" theme-btn my-3 py-4 px-0"
        title="Get it on Google Play"
        rel="noopener"
        href="https://play.google.com/store/apps/details?id=com.ibt.fancythattoken"
        target="_blank"
      >
        <img
          alt=""
          className="m-2"
          width="191"
          src={google_play}
        />
      </a>
    </div>
  );
};

export default GooglePlayButton;
