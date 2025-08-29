import { createSlice, nanoid } from "@reduxjs/toolkit"
import type { PayloadAction } from "@reduxjs/toolkit"

interface User {
    id: string,
    name: string,
    password: string
}

const initialState: User[] = [
    {id: '1', name: 'zlava', password: '1111'},
    {id: '2', name: 'vlad', password: '1111'},
    {id: '3', name: 'igor', password: '1111'},
    {id: '4', name: 'samir', password: '1111'}
    
]



const UserSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {
        addUser :{
            reducer(state, action: PayloadAction<User>) {
                state.push(action.payload)
            },
            prepare(name: string, password: string) {
                return {
                    payload: {
                        id: nanoid(), name: name, password:password
                    }
                }
            }
        }
    }
})

export const { addUser } = UserSlice.actions

export default UserSlice.reducer