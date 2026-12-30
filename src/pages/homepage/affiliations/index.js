import nasaLogo from "../../../icons/nasa-logo.jpg";
import nsfLogo from "../../../icons/nsf-logo.jpg";
import {
  AffiliationsContainer,
  AffiliationsHeading,
  AffiliationList,
  AffiliationLink,
  AffiliationMark,
  AffiliationLogo,
  AffiliationName,
} from "./style";

const affiliations = [
  {
    acronym: "NASA",
    name: "National Aeronautics and Space Administration",
    url: "https://www.nasa.gov/",
    logo: nasaLogo,
  },
  {
    acronym: "NSF",
    name: "U.S. National Science Foundation",
    url: "https://www.nsf.gov/",
    logo: nsfLogo,
  },
  {
    acronym: "GEMS",
    name: "Institute for Geospatial and Environmental Management Solutions",
    url: "https://www.gemsinstitute.org/",
    logo: "https://static.wixstatic.com/media/902ad7_1ef44fd9d99744219d91f1b2217f74f9~mv2.png",
  },
];

function Affiliations() {
  return (
    <AffiliationsContainer aria-labelledby="affiliations-title">
      <AffiliationsHeading id="affiliations-title">Affiliations</AffiliationsHeading>
      <AffiliationList>
        {affiliations.map((affiliation) => (
          <AffiliationLink
            key={affiliation.acronym}
            href={affiliation.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`${affiliation.name} (opens in a new tab)`}
          >
            {affiliation.logo ? (
              <AffiliationLogo src={affiliation.logo} alt={`${affiliation.name} logo`} />
            ) : (
              <AffiliationMark>{affiliation.acronym}</AffiliationMark>
            )}
            <AffiliationName>{affiliation.name}</AffiliationName>
          </AffiliationLink>
        ))}
      </AffiliationList>
    </AffiliationsContainer>
  );
}

export default Affiliations;
