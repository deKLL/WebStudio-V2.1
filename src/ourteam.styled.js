import styled from "styled-components";

let TeamContainer = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
`

let OurTeamTitle = styled.h3`
    font-family: "Roboto", sans-serif;
    font-size: 36px;
    text-align: center;
    margin-bottom: 50px;
`
let TeamUnited = styled.ul`
    display: flex;
    justify-content: center;
    gap: 30px;
    
`

let TeamClass = styled.li`
    list-style: none;
    text-align: center;
    width: 270px;
    height: 430px;
    outline: 1px black solid;
`

let TeamImg = styled.img`
    width: 270px;
    height: 260px;
`

let TeamH5 = styled.h5`
    font-family: "Roboto", sans-serif;
    font-size: 16px;
    color: #000;
`

let TeamP = styled.p`
    font-family: "Roboto", sans-serif;
    font-size: 16px;
    color: #757575;
    
`

export { TeamClass, TeamH5, TeamImg, TeamP, TeamUnited, OurTeamTitle, TeamContainer }