import ImageSlider from "./components";   // path check karo
import "./App.css";

function App() {
  return (
    <div>
      <ImageSlider 
        url="https://picsum.photos/v2/list"
        limit={5}
        page={1}
      />
    </div>
  );
}

export default App;