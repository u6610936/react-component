import Greetings from "./components/Greetings";
import User from "./components/User";
import "./App.css";

function App() {
  return (
    <div className="container">
      <Greetings />

      <div className="name">
        <User name="Thanakrit" />
        <User name="Kodklangdon" />
      </div>
    </div>
  );
}

export default App;
