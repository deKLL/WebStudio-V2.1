import styled from "styled-components";

let TaskImg = styled.img`
width: 370px;
height: 370px;
`

let TaskUl = styled.ul`
    display: flex;
    justify-content: center;
    gap: 30px
`

let TaskLi = styled.li`
list-style: none;
`
let TaskDiv = styled.div`
position: relative;
`
let TaskP = styled.p`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 70%;
    position: absolute;
    bottom: 0;
    left: 0;
    color: #fff;
    font-family: "Roboto", sans-serif;
`
export { TaskImg, TaskUl, TaskLi, TaskDiv, TaskP }