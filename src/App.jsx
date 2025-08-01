import "./App.css";
import Header from "./components/Header";
import Body from "./components/Body";
import Sec1 from "./components/Sec1";
import Card from "./components/Card1";
import cardData from "./components/Array_for_Card1";
import Sec2 from "./components/Sec2";
import Sec3 from "./components/Sec3";
import Footer from "./components/Footer";

const App = () => {
  const mapped = cardData.map((ele, id) => {
    return (
      <Card
        key={id}
        image={ele.image}
        title={ele.title}
        description={ele.description}
        linktext={ele.linkText}
      />
    );
  });

  return (
    <div className="rC">
      <Header />
      <Body />
      <div className=" px-8">
        <Sec1 />
      </div>

      <div className="flex gap-2  px-8">{mapped}</div>
      <Sec2 />
      <div className="px-8">
        <Sec3 />
      </div>

      <Footer />
    </div>
  );
};

export default App;
