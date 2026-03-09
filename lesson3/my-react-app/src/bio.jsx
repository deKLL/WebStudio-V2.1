import App from './App'
function Bio() {
    let name = 'Denys'
    let link = "https://pixabay.com/"
    const a = 1000
    const b = 100
    const result = a / b
    const colors = ['red', 'green', 'blue']
        return (
        <>
            <h1>{name}</h1>
            <p>Ласкаво Просимо</p>
            <img src={"https://static.vecteezy.com/system/resources/thumbnails/033/129/417/small/a-business-man-stands-against-white-background-with-his-arms-crossed-ai-generative-photo.jpg"} alt="person"/>
            <a href={link}>PIXABAY</a>
            <p>1000/100 = {result}</p>
            <ul>
                {colors.map(color => (
                    <li>{color}</li>
                ))}
            </ul>

        </>
    )

}

export default Bio






// function Bio(){
//     return (
//         <>
//         <h3 className="head">My Bio</h3>
//             <div className="myBio">
//             <img className="portrait" src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMZzZcw0K_YiPYmtAARhLWMj1SJERN5M2hsQ&s"} alt="portrait"/>
//             <ul className="info">
//                 <li>Name: DENYS</li>
//                 <li>AGE: 17</li>
//                 <li>HOBBIES:</li>
//             </ul>
//             </div>
//         </>
//     )
// }