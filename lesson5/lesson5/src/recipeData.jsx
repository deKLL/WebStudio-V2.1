import recipe from './recipe.json'

function RecipeData({data}){
    return(
        <>
            <h1>Hello world</h1>
            <ul>
                <li key={item.name}>
                    <p>{item.name}</p>
                    <p>{item.calories}</p>
                    <img src={item.image} alt="image" />
                </li>

            </ul>
        </>
    )
}
export default RecipeData;