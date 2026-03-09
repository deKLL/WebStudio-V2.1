import data from "./data.js"
import "./index.css"
import React from 'react';
import PropTypes from 'prop-types';
import {ImageShop, MyUl} from "./shop.styled.js";

function ShopData({data}) {
    return (
        <>
            <h1>Electronics Shop</h1>
            <MyUl>
                {data.map((el) => {
                    return (
                        <li>
                            <h3>{el.name}</h3>
                            <p>{el.model}</p>
                            <ImageShop src={el.image} alt="" width={300} height={300} />
                            <p>{el.data_release}</p>
                        </li>

                    )
                })}
            </MyUl>
        </>
    )
}
ShopData.propTypes = {
    image: PropTypes.string,
    name: PropTypes.string,
}
export default ShopData