import { useAppDispatch, useAppSelector } from "../../app/hook"
import { getCurrentUser, logoutUser } from "../AuthSlice/authSlise";
import { Link } from "react-router-dom";

const Navbar = () => {
    const currentUser = useAppSelector(getCurrentUser)
    const dispatch = useAppDispatch()
    
    
    let navContent: React.ReactNode = null;


    if (currentUser) {
        const onLogoutButton = () => {dispatch(logoutUser())}

        navContent = (
            <div className="navContent">
                <div className="userDetails">
                    <Link to={'/users'}>UsersList</Link>
                    <button className="button small" onClick={onLogoutButton}>
                        Logout
                    </button>
                </div>
            </div>
        )
    }


    return <nav>
        <section>
            <h1>Welcome to site {currentUser}</h1>
            {navContent}
        </section>
    </nav>
}


export default Navbar