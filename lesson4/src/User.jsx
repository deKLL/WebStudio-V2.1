
import userList from "./UserList";

const User = ({ userList }) => {
    console.log(userList)
    return (
        <ul>
            {userList.map(user => (
                <>
                    <li>Name: {user.name}</li>
                    <li>Age: {user.age}</li>
                    <li>City: {user.address.city}</li>
                </>

            ))}
        </ul>
    );
};

export default User
