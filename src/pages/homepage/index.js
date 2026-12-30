import Footer from "../../commons/footer";
import Header from "../../commons/header";
import EducationContent from "./education";
import ExperienceContent from "./experience";
import Publications from "./publications";
import Certifications from "./certifications";
import Projects from "./projects";
import Affiliations from "./affiliations";
// import Expertise from "./expertise";
import HomepageContent from "./main";
import { HomepageColumns, Page } from "./style.js";

function Homepage() {
  return (
    <Page>
      <Header hideLogo={false} />
      <HomepageContent />
      {/* <Expertise /> */}
      <HomepageColumns>
        <Publications />
        <Projects />
      </HomepageColumns>
      <HomepageColumns>
        <EducationContent />
        <ExperienceContent />
        <Certifications />
      </HomepageColumns>
      <Affiliations />
      <Footer />
    </Page>
  );
}

export default Homepage;
