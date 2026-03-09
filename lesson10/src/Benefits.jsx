import React from 'react';
import {
    BenefitsList,
    BenefitItem,
    BenefitTitle,
    BenefitDescription,
    BenefitImg,
} from './benefits.styled';

const BENEFITS_DATA = [
    {
        id: 1,
        title: 'УВАГА ДО ДЕТАЛЕЙ',
        text: 'Ідейні міркування, і навіть початок повсякденної роботи з формування позиції.',
        icon: 'https://m.media-amazon.com/images/I/41QZSg8drOL.jpg'
    },
    {
        id: 2,
        title: 'ПУНКТУАЛЬНІСТЬ',
        text: 'Завдання організації, особливо рамки і місце навчання кадрів тягне у себе.',
        icon: 'https://miro.medium.com/0*A7MUqyCLvZDcHkfM.jpg'
    },
    {
        id: 3,
        title: 'ПЛАНУВАННЯ',
        text: 'Так само консультація з широким активом значною мірою зумовлює.',
        icon: 'https://images.ctfassets.net/ub3bwfd53mwy/5zi8myLobtihb1cWl3tj8L/45a40e66765f26beddf7eeee29f74723/6_Image.jpg?w=750'
    },
    {
        id: 4,
        title: 'СУЧАСНІ ТЕХНОЛОГІЇ',
        text: 'Значимість цих проблем настільки очевидна, що реалізація планових завдань.',
        icon: 'https://i.pinimg.com/564x/0e/db/0c/0edb0c9d8580db9ee23b01aac9b2027f.jpg'
    }
];

export const Benefits = () => {
    return (
        <BenefitsList>
            {BENEFITS_DATA.map(({ id, title, text, icon }) => (
                <BenefitItem key={id}>
                    <BenefitImg src={icon} alt={title} />
                    <BenefitTitle>{title}</BenefitTitle>
                    <BenefitDescription>{text}</BenefitDescription>
                </BenefitItem>
            ))}
        </BenefitsList>
    );
};