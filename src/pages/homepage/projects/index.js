import HomepageTitle from "../../../components/homepage-titles";
import ProjectData from "../../../data/projects"
import { ProjectsContainer, ProjectsGrid, ViewAllLink } from "./style";
import ProjectBox from "../../../components/project-box";

function Projects() {
    return (
        <ProjectsContainer>
            <HomepageTitle title='Selected Research & Technical Projects' />
            <ProjectsGrid>
                {ProjectData.slice(0, 4).map((project, index) => (
                    <ProjectBox
                        project={project}
                        index={index}
                        key={`project_${index}`}
                    />
                ))}
            </ProjectsGrid>
            <ViewAllLink href="/projects">View all projects →</ViewAllLink>
        </ProjectsContainer>
    )
};

export default Projects;
