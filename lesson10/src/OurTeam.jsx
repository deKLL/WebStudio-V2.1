import { TeamClass, TeamH5, TeamImg, TeamP, ContentWrapper } from "./ourteam.styled"

function OurTeam({ img, name, role }) {
    return(
        <TeamClass>
            <TeamImg src={img} alt={name} />
            <ContentWrapper>
                <TeamH5>{name}</TeamH5>
                <TeamP>{role}</TeamP>
            </ContentWrapper>
        </TeamClass>
    )
}

export default OurTeam