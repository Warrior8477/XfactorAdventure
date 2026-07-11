import { useEffect, useState } from "react";

import Loader from "./components/layout/Loader";
import Home from "./pages/Home";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Prevent scrolling while loader is visible
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const handleLoaderComplete = () => {
    document.body.style.overflow = "auto";

    // Wait for loader exit animation
    setTimeout(() => {
      setLoading(false);
    }, 100);
  };

  return (

    <>
      {loading ? (
        <Loader onComplete={handleLoaderComplete} />
      ) : (
        <Home />
      )}
    </>

  );
}

export default App;