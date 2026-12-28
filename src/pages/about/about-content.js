import { useCookies } from "react-cookie";
import githubLogo from "../../svg/github.svg";
import linkedinLogo from "../../svg/linked_in.svg";
import {
  AboutContainer,
  BioBox,
  ContactLink,
  Contacts,
  H1,
  H2,
  LogoIcon,
  LogoImgButton,
} from "./style.js";

import { PageContainer } from "../../utils/styled-component";

function AboutContent() {
  // eslint-disable-next-line
  const [cookies, _] = useCookies(["view"]);

  const email = "svchandel@aggies.ncat.edu";
  const themeControl = { dark: 1, light: 0 };

  return (
    <PageContainer>
      <AboutContainer>
        <H1>Shikha Virender Chandel</H1>
        <H2>Ph.D. Student · Applied Science and Technology</H2>

        <Contacts>
          <ContactLink href={`mailto:${email}`}>{email}</ContactLink>
          <ContactLink href="https://www.gemsinstitute.org/" target="_blank" rel="noreferrer">
            GEMS Lab
          </ContactLink>
          <LogoIcon href="https://github.com/Shikhachandel" target="_blank" rel="noreferrer">
            <LogoImgButton
              $theme={themeControl[cookies.view]}
              src={githubLogo}
              alt="github"
            />
          </LogoIcon>
          <LogoIcon
            href="https://www.linkedin.com/in/shikhachandel/"
            target="_blank"
            rel="noreferrer"
          >
            <LogoImgButton src={linkedinLogo} alt="linkedin" />
          </LogoIcon>
          <ContactLink
            href={`${process.env.PUBLIC_URL}/Resume.pdf`}
            target="_blank"
            rel="noreferrer"
          >
            Resume
          </ContactLink>
        </Contacts>

        <BioBox>
          <p>
            Hi, I'm <strong>Shikha Chandel</strong>, an AI Researcher, AI Engineer, and Ph.D. student at North Carolina A&amp;T State University, working at the intersection of Artificial Intelligence, Computer Vision, Remote Sensing, and Geospatial Science.
          </p>
          <p>
            My research explores deep learning and foundation models for satellite imagery analysis, disaster assessment, and environmental monitoring. I am particularly interested in developing intelligent solutions that address real-world challenges through AI-driven geospatial research.
          </p>
          <p>
            Beyond my research, I bring industry experience in software engineering and technical expertise in Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), Machine Learning, Deep Learning, data engineering, MLOps, and full-stack development.
          </p>
          <p>
            I enjoy bridging the gap between research and engineering by transforming complex ideas into practical, scalable, and impactful solutions.
          </p>
        </BioBox>
      </AboutContainer>
    </PageContainer>
  );
}

export default AboutContent;
