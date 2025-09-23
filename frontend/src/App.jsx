import { Outlet } from "react-router-dom";
import Navigation from "./pages/Auth/Navigation";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  return (
    <>
      <ToastContainer />
      <Navigation />
      <main className="py-3 md:pl-0 pl-0 pt-20 md:pt-3">
        <Outlet />
      </main>
    </>
  );
};

export default App;
