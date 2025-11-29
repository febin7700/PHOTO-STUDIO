

import Footer from "./Footer";
import Hero from "./Hero";
import HeaderSection from "../sections/HeaderSection";
import CategoryGridSection from "../sections/CategoryGridSections";
import ImageCollageSection from "../sections/ImageCollageSection";


const Layout1 = ({ children }) => (
  <div className="min-h-screen flex flex-col">
    <Hero/>
  <HeaderSection/>
  <ImageCollageSection/>
  <CategoryGridSection/>
    <main className="flex-grow">{children}</main>
    <Footer />
  </div>
);

export default Layout1;
