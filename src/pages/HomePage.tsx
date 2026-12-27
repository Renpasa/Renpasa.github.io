import Hero from "../components/Hero";
import Research from "../components/Research";
import ResumeContact from "../components/ResumeContact";
import SelectedWork from "../components/SelectedWork";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8">
        <SelectedWork />
        <Research />
        <ResumeContact />
      </div>
    </div>
  );
}
