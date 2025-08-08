import { createRoot } from "react-dom/client";
import "./index.css";
import Navbar from "./header/navbar";
import { Hero, Hero2 } from "./main/hero/hero";
import Service from "./main/services/services";
import Features from "./main/features/features";
import Arishin from "./main/ARSHIN/arishin";
import Feature2 from "./main/2nd_features/features2";
import Help from "./main/help/help";
import Quession from "./main/quession/quession";
import Footer from "./footer/footer";

createRoot(document.getElementById("root")!).render(
  <div className="container">
    <Navbar />
    <Hero />
    <Service />
    <Features />
    <Arishin />
    <Feature2 />
    <Help />
    <Hero2 />
    <Quession/>
    <Footer/>
  </div>
);
