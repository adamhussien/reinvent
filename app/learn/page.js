import Leaders from "../components/aws";
import Ceo from "../components/ceo";
import Footer from "../components/footer";
import Future from "../components/future";
import Keynotes from "../components/keynotes";
import Navbar from "../components/navbar";

export default function Learn(){
    return(
      <>
      <Navbar/>
      <Keynotes/>
      <Future/>
      <Ceo/>
      <Leaders/>
      <Footer/>
      </>
    )
}