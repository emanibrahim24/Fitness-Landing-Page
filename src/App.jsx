import { useState } from "react";
import Navbar   from "./Components/Navbar/Navbar";
import Hero     from "./Components/Hero/Hero";
import Features from "./Components/Features/Features";
import CTA      from "./Components/CTA/CTA";
import Footer   from "./Components/Footer/Footer";

export default function App() {
  const [dark, setDark] = useState(true);

  return (
    <div data-theme={dark ? "dark" : "light"}>
      <Navbar dark={dark} onToggleTheme={() => setDark(d => !d)} />
      <main>
        <Hero     dark={dark} />
        <Features dark={dark} />
        <CTA      dark={dark} />
      </main>
      <Footer />
    </div>
  );
}
