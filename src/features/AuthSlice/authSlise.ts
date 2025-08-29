import { createSlice } from "@reduxjs/toolkit"
import type { PayloadAction } from "@reduxjs/toolkit"
import type { RootState } from "../../app/store"

interface CurrentUser {
    currentUserId: string | null
}


const initialState: CurrentUser = {
    currentUserId: null
}


const AuthSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginUser(state, action: PayloadAction<CurrentUser>) {
            const { currentUserId } = action.payload
            state.currentUserId = currentUserId
        },
        logoutUser(state) {
            state.currentUserId = null
        }
    }
})


export const {loginUser, logoutUser} = AuthSlice.actions

export default AuthSlice.reducer

export const getCurrentUser = (state: RootState) => state.auth.currentUserId