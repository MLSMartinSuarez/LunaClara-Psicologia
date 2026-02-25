import {useState} from "react";
import "./App.css"
import Main from "./components/Main/Main";
import SplashScreen from "./components/Main/SplashScreen";
import Header from "./components/Header/Header";

function App() {
  const [splash, setSplash] = useState(true);

  const finishSplash = () => {
    setSplash(false);
  };

  return (
    <>
      {splash && <SplashScreen onComplete={finishSplash}/>}
      {!splash && (
        <>
          <Header/>
          <Main/>
        </>
      )}
    </>
  )
}

export default App;
