import { useAppSelector } from "../../app/hook"
import { getCurrentUser } from "../AuthSlice/authSlise"
import { Link } from "react-router-dom"



const UserList = () => {
    const selectAllUsers = useAppSelector(state => state.users)
    const currentUser = useAppSelector(getCurrentUser)

    const sortedUserArray = selectAllUsers.filter(user => user.name !== currentUser)

    let navContent = sortedUserArray.map(user => (
        <article className="post-excerpt" key={user.id} style={{marginBottom:'1rem'}}>
            <Link to = {`/chat/${user.name}`}>{user.name}</Link>
            <div>
                <p>Begin chat</p>
            </div>
        </article>
    ))


    return <section className="post-list">
        <h3>Users chats</h3>
        {navContent}
    </section>
}

export default UserList