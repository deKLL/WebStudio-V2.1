import styled from "styled-components";

let UlClients = styled.ul`
    display: flex;
    justify-content: center;
    gap: 30px;
`

let LiClients = styled.li`
    list-style: none;
`
let AClients = styled.a`
    &:hover{
        color: #2196F3;
    }
`

let DivClients = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 170px;
    height: 90px;
    outline: 1px solid black;
    transition: .3s;
    border-radius: 4px;
    &:hover{
        outline: 1px solid #2196F3;
    }
`

export {UlClients, DivClients, LiClients}