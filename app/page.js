
import Build from "./components/build";
import Built from "./components/built";
import Explore from "./components/explore";
import Accordian from "./components/faq";
import Footer from "./components/footer";
import Forward from "./components/forward";
import Cloud from "./components/global";
import Grid from "./components/gridcard";

import Hero from "./components/hero";
import Navbar from "./components/navbar";
import Replay from "./components/replay";

export default function Home() {
  return (
    <div className="">
      <main className="">
       <Navbar />
     
     <Hero/>
     <Explore />
     <Cloud/>
     <Build />
     <Forward/>
     <Grid />
     <Replay/>
     <Accordian/>
     <Built/>
     <Footer/>
      </main>
      
    </div>
  );
}
