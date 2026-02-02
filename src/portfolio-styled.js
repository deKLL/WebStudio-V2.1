import styled from "styled-components";

let Navigation = styled.ul` 
    display:flex;
    justify-content: center;
    list-style: none;
    gap:10px;
`
let Options = styled.button`
    font-family: Roboto, sans-serif;
    font-weight: 500;
    font-size: 16px;
    text-align: center;
    border-radius: 4px;
    border: none;
    cursor: pointer;
    background: #F5F4FA;
    width: auto;
    height: 48px;
    min-width: 73px;
    
    &:hover {
        background: #2196F3;
    }
    
`
let Grid = styled.ul`
    display: grid;
    grid-template-columns: repeat(3, 1fr); /* Рівно 3 колонки */
    gap: 30px; /* Відступи між картками */
    padding: 0;
    margin: 0 auto;
    max-width: 1200px;
    list-style: none;
`;

let CardItem = styled.li`
    border: 1px solid #eeeeee;
    transition: box-shadow 250ms ease;

    &:hover {
        box-shadow: 0px 1px 1px rgba(0, 0, 0, 0.12), 0px 4px 4px rgba(0, 0, 0, 0.06);
        cursor: pointer;
    }
`;

let Thumb = styled.div`
    position: relative;
    overflow: hidden;
    height: 294px;
    width: 100%;
`;

let Overlay = styled.div`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(33, 150, 243, 0.9);
    color: white;
    padding: 63px 24px;
    transform: translateY(100%); /* Зсунутий вниз */
    transition: transform 250ms ease;

    ${CardItem}:hover & {
        transform: translateY(0);
    }
`;

let Meta = styled.div`
    padding: 20px 24px;
`;

let Title = styled.h2`
    font-size: 18px;
    color: #212121;
    margin: 0 0 4px 0;
`;

let Category = styled.p`
    font-size: 16px;
    color: #757575;
    margin: 0;
`;

export { Navigation, Options, Grid, CardItem, Thumb, Overlay, Meta, Title, Category };