import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import ReciterDetails from "./pages/ReciterDetails";
import Favorites from "./pages/Favorites";
import NotFound from "./pages/NotFound";
import AudioPlayer from "./components/AudioPlayer";

const App = () => {
  return (
    <AppProvider>
      <BrowserRouter>
      
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="reciter/:id" element={<ReciterDetails />} />
            <Route path="favorites" element={<Favorites />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
         <AudioPlayer />
      </BrowserRouter>
     
    </AppProvider>
    

  );
};

export default App;
