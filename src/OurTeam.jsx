import {TeamClass, TeamH5, TeamImg, TeamP, TeamUnited, OurTeamTitle, TeamContainer} from "./ourteam.styled"

function OurTeam() {
    return (
        <>
            <TeamContainer>
                <OurTeamTitle>Наша Команда</OurTeamTitle>
                <TeamUnited>
                    <TeamClass>
                        <TeamImg src="https://applaws.com/uk/wp-content/uploads/sites/3/2025/06/orange_kitten.png"
                                 alt="student"/>
                        <TeamH5>Ігор Дем'яненко</TeamH5>
                        <TeamP>Product Designer</TeamP>
                    </TeamClass>
                    <TeamClass>
                        <TeamImg src="https://applaws.com/uk/wp-content/uploads/sites/3/2025/06/orange_kitten.png"
                                 alt="student"/>
                        <TeamH5>Ігор Дем'яненко</TeamH5>
                        <TeamP>Product Designer</TeamP>
                    </TeamClass>
                    <TeamClass>
                        <TeamImg src="https://applaws.com/uk/wp-content/uploads/sites/3/2025/06/orange_kitten.png"
                                 alt="student"/>
                        <TeamH5>Ігор Дем'яненко</TeamH5>
                        <TeamP>Product Designer</TeamP>
                    </TeamClass>
                    <TeamClass>
                        <TeamImg src="https://applaws.com/uk/wp-content/uploads/sites/3/2025/06/orange_kitten.png"
                                 alt="student"/>
                        <TeamH5>Ігор Дем'яненко</TeamH5>
                        <TeamP>Product Designer</TeamP>
                    </TeamClass>
                </TeamUnited>
            </TeamContainer>
        </>
    )
}

export default OurTeam