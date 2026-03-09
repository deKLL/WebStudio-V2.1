import styled from 'styled-components';

const BenefitsList = styled.ul`
    display: flex;
    flex-wrap: wrap;
    gap: 30px;
    padding: 0;
`;

const BenefitItem = styled.li`
    width: 270px; 
`;

const BenefitTitle = styled.h3`
    font-size: 14px;
    margin-bottom: 10px;
`;

const BenefitDescription = styled.p`
    font-size: 14px;
    color: #757575;
`;
const BenefitImg = styled.img`
    width: 270px;           /* Ширина як у всього блоку */
    height: 120px;          /* Можна налаштувати висоту за бажанням */
    object-fit: cover;      /* Щоб котик не розтягувався, а обрізався по формі */
    border-radius: 4px;
    margin-bottom: 30px;
`;
export { BenefitTitle, BenefitDescription, BenefitItem, BenefitsList, BenefitImg };