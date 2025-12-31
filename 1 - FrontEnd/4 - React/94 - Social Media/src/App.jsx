import Footer from "./components/Footer";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import CreatePost from "./components/CreatePost";

const App = () => {
  return (
    <>
      <div className="app-container">
        <Sidebar />
        <div className="content">
          <Header />
          <CreatePost />
          <Footer />
        </div>
      </div>
    </>
  );
};

export default App;
