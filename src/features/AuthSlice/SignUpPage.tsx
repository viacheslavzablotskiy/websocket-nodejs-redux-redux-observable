import { useNavigate } from "react-router-dom"
import { useAppDispatch, useAppSelector } from "../../app/hook"
import { addUser } from "../UserSlice/userSlice"
import { useState } from "react"



interface LoginPageFields extends HTMLFormControlsCollection {
    name: HTMLInputElement,
    password: HTMLInputElement,
}


interface LoginFormAdd extends HTMLFormElement {
    readonly elements: LoginPageFields
}


const SignUpPage = () => {
    const selectorAllUsers = useAppSelector(state => state.users)
    const dispatch = useAppDispatch()
    const navigate = useNavigate()
    const [error, SetError] = useState('')

    const handleSubmit = (e: React.FormEvent<LoginFormAdd>) => {
        e.preventDefault()

        const {elements} = e.currentTarget

        const name = elements.name.value
        const password = elements.password.value


        const isUserExists = selectorAllUsers.find(user => user.name === name && user.password === password)

        if (!isUserExists) {
            dispatch(addUser(name, password))
        } else {
            SetError('This user already exists')
        }

        e.currentTarget.reset()
    }

    const handleSugnIn = () => {
        navigate('/')
    }


    return <section>
        {error.length > 0 && <p>{error}</p>}
        <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name:</label><input id="name" type="text" name='name' required/>
            <label htmlFor="password">Password:</label><input id="password" type="text" name='password' required/>
            <button type="submit">Login</button>{' '}<button onClick={handleSugnIn}>Back to Login</button>
        </form>
    </section>
}


export default SignUpPage