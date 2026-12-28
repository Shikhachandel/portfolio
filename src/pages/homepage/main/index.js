import professionalImage from "../../../icons/professional_image.jpg"
import githubLogo from "../../../svg/github.svg"
import linkedinLogo from "../../../svg/linked_in.svg"
import {
  MainContent, ProfileColumn, IntroContent, ProfileImage, Heading,
  HeadingText, HeadingTitle, HeadingSubtitle, SocialLinks, SocialLink, SocialIcon,
  Description, HighlightContent
} from './style'

function HomepageContent() {
  return (
    <MainContent>
      <ProfileColumn>
        <ProfileImage src={professionalImage} alt="Shikha Chandel" />
        <SocialLink
          href="https://community.asprs.org/chapter-ncat/home"
          target="_blank"
          rel="noreferrer"
        >
          ASPRS Student Chapter President
        </SocialLink>
      </ProfileColumn>
      <IntroContent>
        <Heading>
          <HeadingText>
            <HeadingSubtitle>
              <strong>AI Researcher | Ph.D. Student | AI/ML Engineer | Geospatial Intelligence</strong>
            </HeadingSubtitle>
            <HeadingTitle>
              Bridging Artificial Intelligence, Geospatial Science, and Software Engineering to solve real-world challenges.
            </HeadingTitle>
            <SocialLinks aria-label="Contact links">
              <SocialLink href="https://www.linkedin.com/in/shikhachandel/" target="_blank" rel="noreferrer">
                <SocialIcon src={linkedinLogo} alt="" />
                LinkedIn
              </SocialLink>
              <SocialLink href="mailto:svchandel@aggies.ncat.edu">
                Email
              </SocialLink>
              <SocialLink href="https://github.com/Shikhachandel" target="_blank" rel="noreferrer">
                <SocialIcon src={githubLogo} alt="" />
                GitHub
              </SocialLink>
              <SocialLink href={`${process.env.PUBLIC_URL}/Resume.pdf`} target="_blank" rel="noreferrer">
                Curriculum Vitae
              </SocialLink>
            </SocialLinks>
          </HeadingText>
        </Heading>
        <Description>
          <p>
            Hi, I'm Shikha Chandel, an <strong>AI Researcher, AI Engineer, and Ph.D. student at North Carolina A&amp;T State University</strong>, working at the intersection of Artificial Intelligence, Computer Vision, Remote Sensing, and Geospatial Science. My research focuses on leveraging deep learning and foundation models for satellite imagery analysis, disaster assessment, and environmental monitoring.
          </p>
          <p>
            I bring industry experience in software engineering and technical expertise in LLMs, RAG, Machine Learning, Deep Learning, Data Engineering, MLOps, and Full-Stack Development. I am passionate about bridging the gap between AI research and software engineering to develop practical, scalable, and impactful solutions for real-world challenges.
          </p>
        </Description>
      </IntroContent>
    </MainContent>
  );
}

export default HomepageContent;
