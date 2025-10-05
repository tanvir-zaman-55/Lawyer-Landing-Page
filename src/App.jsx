import "./App.css";
import Navbar from "../sections/Navbar";
import Home from "../sections/Home";
import Achievements from "../sections/Achievements";
import Services from "../sections/Services";
import Testimonials from "../sections/Testimonials";
import Questions from "../sections/Questions";
import Contact from "../sections/Contact";
function App() {
  return (
    <div>
      {<Navbar />}
      {<Home />}
      {<Services />}
      {<Achievements />}
      {<Testimonials />}
      {<Questions />}
      {<Contact />}
    </div>
  );
}

export default App;
