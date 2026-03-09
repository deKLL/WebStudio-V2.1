import styled from "styled-components";

let Section = styled.section`
    background-color: #F5F4FA;
    padding: 94px 0;
`

let Container = styled.div`
    width: 1200px;
    padding: 0 15px;
    margin: 0 auto;
`

let SectionTitle = styled.h2`
    font-size: 36px;
    line-height: 1.16;
    text-align: center;
    letter-spacing: 0.03em;
    color: #212121;
    margin-bottom: 50px;
    font-weight: 700;
`

let TeamUnited = styled.ul`
    display: flex;
    gap: 30px;
`

let TeamClass = styled.li`
    background-color: #FFFFFF;
    border-radius: 0px 0px 4px 4px;
    width: 270px;
    text-align: center;
`

let TeamImg = styled.img`
    width: 270px;
    height: 260px;
    object-fit: cover;
`

let ContentWrapper = styled.div`
    padding: 30px 0;
`

let TeamH5 = styled.h3`
    font-size: 16px;
    font-weight: 500;
    color: #212121;
    margin-bottom: 10px;
`

let TeamP = styled.p`
    font-size: 16px;
    color: #757575;
`

export {Section, Container, SectionTitle, TeamUnited, TeamClass, TeamImg, ContentWrapper, TeamH5, TeamP}