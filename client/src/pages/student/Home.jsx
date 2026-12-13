import CourceSection from "../../components/student/CourceSection";
import Companies from "../../components/student/Companies";
import Hero from "../../components/student/Hero";
import CourceCard from "../../components/student/CourceCard";
import LearnerVoices from "../../components/student/LearnerVoices";
import CallToAction from "../../components/student/CallToAction";
import Footer from "../../components/student/Footer";

const Home = () => {
  return (
    <div>
      <Hero />
      <Companies />
      <CourceSection />
      <CourceCard />
      <LearnerVoices />
      <CallToAction />
      <Footer/>
    </div>
  );
};

export default Home;
