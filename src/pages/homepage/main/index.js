import professionalImage from "../../../icons/professional_image.jpg"
import linkedinLogo from "../../../svg/linked_in.svg"
import {
  MainContent, ProfileColumn, IntroContent, ProfileImage, Heading,
  HeadingText, HeadingTitle, HeadingSubtitle, SocialLinks, SocialLink, SocialIcon,
  SocialVector, Description
} from './style'

function HomepageContent() {
  return (
    <MainContent>
      <ProfileColumn>
        <ProfileImage src={professionalImage} alt="Shikha Chandel" />
        <SocialLinks aria-label="Contact links">
          <SocialLink aria-label="LinkedIn" href="https://www.linkedin.com/in/shikhachandel/" target="_blank" rel="noreferrer">
            <SocialIcon src={linkedinLogo} alt="" />
          </SocialLink>
          <SocialLink aria-label="Email" href="mailto:svchandel@aggies.ncat.edu">
            <SocialVector viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 5.5h18v13H3z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </SocialVector>
          </SocialLink>
          <SocialLink aria-label="GitHub" href="https://github.com/Shikhachandel" target="_blank" rel="noreferrer">
            <SocialVector viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M12 2.25a10 10 0 0 0-3.16 19.49c.5.09.69-.21.69-.47v-1.86c-2.52.55-3.05-1.07-3.05-1.07-.41-1.05-1-1.33-1-1.33-.82-.56.06-.55.06-.55.91.06 1.39.94 1.39.94.81 1.39 2.13.99 2.65.76.08-.59.32-.99.58-1.22-2.01-.23-4.12-1.01-4.12-4.49 0-.99.35-1.8.94-2.43-.09-.23-.41-1.15.09-2.4 0 0 .77-.25 2.48.93a8.6 8.6 0 0 1 4.52 0c1.71-1.18 2.48-.93 2.48-.93.5 1.25.18 2.17.09 2.4.59.63.94 1.44.94 2.43 0 3.49-2.11 4.26-4.13 4.48.32.28.61.82.61 1.66v2.47c0 .26.18.57.69.47A10 10 0 0 0 12 2.25Z" />
            </SocialVector>
          </SocialLink>
          <SocialLink aria-label="Curriculum Vitae" href={`${process.env.PUBLIC_URL}/Resume.pdf`} target="_blank" rel="noreferrer">
            <SocialVector viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 2.75h8l4 4v14.5H6z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <path d="M14 2.75v4h4M9 12h6M9 16h6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </SocialVector>
          </SocialLink>
        </SocialLinks>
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
