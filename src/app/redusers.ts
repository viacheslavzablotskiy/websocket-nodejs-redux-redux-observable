import { combineReducers } from "@reduxjs/toolkit";
import AuthReduser from '../features/AuthSlice/authSlise' 
import UserReduser from '../features/UserSlice/userSlice'
import MessageReduser from '../features/ChatSlice.ts/ChatSlice'



export const rootReduser = combineReducers({
    auth: AuthReduser,
    users: UserReduser,
    chat: MessageReduser,
})



export type RootStateR = ReturnType<typeof rootReduser>