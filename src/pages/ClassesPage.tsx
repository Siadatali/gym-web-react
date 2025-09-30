import Navbar from "@/components/Navbar";
import Classes from "@/components/Classes";
import Footer from "@/components/Footer";

const ClassesPage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <Classes />
      </div>
      <Footer />
    </div>
  );
};

export default ClassesPage;
