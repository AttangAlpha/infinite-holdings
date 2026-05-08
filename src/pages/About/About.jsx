import AboutHero from "../../components/About/AboutHero/AboutHero";
import AboutStory from "../../components/About/AboutStory/AboutStory";
import AboutMissionVision from "../../components/About/AboutMissionVision/AboutMissionVision";
import AboutTimeline from "../../components/About/AboutTimeline/AboutTimeline";
import AboutApproach from "../../components/About/AboutApproach/AboutApproach";
import AboutTeam from "../../components/About/AboutTeam/AboutTeam";
import AboutIndustries from "../../components/About/AboutIndustries/AboutIndustries";
import AboutValues from "../../components/About/AboutValues/AboutValues";
import HelloCTA from "../../components/HelloCTA/HelloCTA";

export default function About({ navigate }) {
  return (
    <div>
      <AboutHero />
      <AboutStory navigate={navigate} />
      {/* <AboutTimeline /> */}
      <AboutMissionVision />
      <AboutApproach />
      <AboutTeam />
      <AboutIndustries />
      <AboutValues />
      <HelloCTA navigate={navigate} />
    </div>
  );
}