import HomepageTitle from "../../../components/homepage-titles";
import { CertificationsContainer, CertificateList, CertificateLink } from "./style";
import CertificationData from "../../../data/certifications";

function Certifications() {
  return (
    <CertificationsContainer>
      <HomepageTitle title="Honors & Leadership" />
      <CertificateList>
        {CertificationData.map((certificate) => (
          <li key={certificate.file || certificate.title}>
            <CertificateLink href={certificate.file} target="_blank" rel="noreferrer">
              {certificate.title}
            </CertificateLink>
          </li>
        ))}
      </CertificateList>
    </CertificationsContainer>
  );
}

export default Certifications;
