import recipeData from "./recipeData"

function Recipe({data}) {
    return(
        <>
        <ul>
            {data.map((item, index) => (
                <li key={index}>
                    <div>{item.name}</div>
                    <div>{item.calories} calories</div>
                    <img src={item.image} alt={item.name} style={{width: '200px'}}/>
                </li>
            ))}
        </ul>
        </>
    )
}

export default Recipe