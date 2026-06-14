import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function MainLayout({ children }) {

  return (

    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
      }}
    >

      <Navbar />

      <div className="container py-4">

        {children}

      </div>

      <Footer />

    </div>
  );
}

export default MainLayout;