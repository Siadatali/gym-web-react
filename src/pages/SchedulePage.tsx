import Navbar from "@/components/Navbar";
import Schedule from "@/components/Schedule";
import Footer from "@/components/Footer";

const SchedulePage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <Schedule />
      </div>
      <Footer />
    </div>
  );
};

export default SchedulePage;
