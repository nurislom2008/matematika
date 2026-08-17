import React from "react";
import Carousel from "../carousel";
import Topics from "../topics"
import WhyMathMaster from "../whythis";
import HowItWorks from "../howWork";
import CTA from "../cta";

const Home = () => {
  return (
    <>
      <Carousel />
      <Topics />
      <WhyMathMaster />
      <HowItWorks />
      <CTA />
    </>
  );
};

export default Home;