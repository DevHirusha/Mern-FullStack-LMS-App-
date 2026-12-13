import CourceSection from "../../components/student/CourceSection";
import Companies from "../../components/student/Companies";
import Hero from "../../components/student/Hero";
import CourceCard from "../../components/student/CourceCard";
import LearnerVoices from "../../components/student/LearnerVoices";

const Home = () => {
  return (
    <div>
      <Hero />
      <Companies />
      <CourceSection />
      <CourceCard />
      <LearnerVoices />
    </div>
  );
};

export default Home;
