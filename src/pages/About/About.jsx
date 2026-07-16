import AboutHero from "../../components/About/AboutHero/AboutHero";
import AboutStory from "../../components/About/AboutStory/AboutStory";
import AboutMissionVision from "../../components/About/AboutMissionVision/AboutMissionVision";
import AboutTimeline from "../../components/About/AboutTimeline/AboutTimeline";
import AboutApproach from "../../components/About/AboutApproach/AboutApproach";
import AboutTeam from "../../components/About/AboutTeam/AboutTeam";
import AboutLeadership from "../../components/About/AboutLeadership/AboutLeadership";
import AboutIndustries from "../../components/About/AboutIndustries/AboutIndustries";
import AboutClients from "../../components/About/AboutClients/AboutClients";
import AboutPartners from "../../components/About/AboutPartners/AboutPartners";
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
      <AboutLeadership />
      <AboutIndustries />
      <AboutClients />
      <AboutPartners navigate={navigate} />
      <AboutValues />
      <HelloCTA navigate={navigate} />
    </div>
  );
}