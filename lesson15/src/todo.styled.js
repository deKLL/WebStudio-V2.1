import styled from "styled-components";

let HeaderBg = styled.header`
    display: flex;
    justify-content: center;
    align-items: center;
    background: #F384FF;
    background: linear-gradient(90deg, rgba(243, 132, 255, 1) 0%, rgba(129, 0, 143, 1) 50%, rgba(243, 132, 255, 1) 100%);
`

let AppInput = styled.input`
    width: 600px;
    height: 100px;
    font-size: 30px;
    padding: 15px;
    border-radius: 20px;
    border: 3px solid #151515;
    background-color: rgba(243, 132, 255, 0.2) ;
    box-shadow: 0 8px 16px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);

    &::placeholder{
        color: #151515;
        opacity: 1;
    }
`

let AppButton = styled.button`
    width: 100px;
    height: 100px;
    border-radius: 20px;
    border: 3px solid #151515;
    background-color: #f384ff;
    cursor: pointer;
    font-size: 30px;
    transition: .3s;
    box-shadow: 0 8px 16px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);

    &:hover{
        background-color: #7e4384;
    }
`

let HeaderGroup = styled.div`
    display: flex;
    margin: 100px;
    gap: 30px;
    justify-content: center;
    align-items: center;
`

let AppLi = styled.li`
    margin: 20px;
    border: 2px solid #f384ff;
    border-radius: 4px;
    padding: 15px;
    background-color: #f8bdff;
    display: flex;
    box-shadow: 0 8px 16px 0 rgba(243, 132, 255, 0.2), 0 6px 20px 0 rgba(243, 132, 255, 0.2);
`
let TaskCount = styled.p`
    display: flex;
    justify-content: center;
    color: #ffa4ff;
`

let DeleteBtn = styled.button`
    background-color: #e83e8c;
    border: none;
    padding: 6px 12px;
    cursor: pointer;
    font-size: 14px;
    transition: 0.2s ease;
    margin-left: auto;
    border-radius: 10%;
    

    &:hover {
        background-color: #780438;
    }

    &:active {
        transform: scale(0.95);
    }


`
let CheckBox = styled.input`
    width: 20px;
    height: 20px;
    border: 10px solid #640288;
    cursor: pointer;
    &:hover{
        box-shadow: 0 8px 16px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);
        transform: scale(1.05);
        transition: transform 0.2s ;
    }
`
let ClearAll = styled.button`
    display: block;
    margin: 0 auto;
    justify-content: center;
    color: #ffa4ff;
    

    background-color: #131313;
    border: none;
    cursor: pointer;
    font-size: 14px;
    border-radius: 10%;

    &:hover {
        background-color: #431229;
    }

    &:active {
        transform: scale(0.95);
    }
`

export { HeaderBg, AppInput, AppButton, HeaderGroup, AppLi, TaskCount, DeleteBtn, CheckBox, ClearAll}