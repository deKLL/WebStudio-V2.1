import React from 'react';
const WelcomeCard = (props) => {
    return (
        <>
            <h1 className="title">{props.user}</h1>
            <ul className="stats">
                <li>{props.age}</li>
                <li>{props.town}</li>
                <li>{props.hobby}</li>
            </ul>
        </>
    )
}

export default WelcomeCard;