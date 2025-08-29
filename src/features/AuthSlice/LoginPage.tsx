import { useNavigate } from "react-router-dom"
import { useAppDispatch, useAppSelector } from "../../app/hook"
import { loginUser } from "./authSlise"



interface LoginPageFields extends HTMLFormControlsCollection {
    name: HTMLInputElement,
    password: HTMLInputElement,
}


interface LoginFormAdd extends HTMLFormElement {
    readonly elements: LoginPageFields
}


const LoginPage = () => {
    const selectorAllUsers = useAppSelector(state => state.users)
    const dispatch = useAppDispatch()
    const navigate = useNavigate()

    const handleSubmit = (e: React.FormEvent<LoginFormAdd>) => {
        e.preventDefault()

        const {elements} = e.currentTarget

        const name = elements.name.value
        const password = elements.password.value


        const isUserExists = selectorAllUsers.find(user => user.name === name && user.password === password)
        console.log(isUserExists?.name);
        

        if (isUserExists) {
            dispatch(loginUser({currentUserId: isUserExists.name}))
            navigate('/users')
        }

        e.currentTarget.reset()
    }

    const handleSugnUp = () => {
        navigate('/signup')
    }


    return <section>
        <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name:</label><input id="name" type="text" name='name' required/>
            <label htmlFor="password">Password:</label><input id="password" type="text" name='password' required/>
            <button type="submit">Login</button>{' '}<button onClick={handleSugnUp}>Sign Up</button>
        </form>
    </section>
}


export default LoginPage