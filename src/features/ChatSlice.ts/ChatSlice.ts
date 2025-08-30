import { createAction, createSlice } from "@reduxjs/toolkit"
import type { PayloadAction } from "@reduxjs/toolkit"
import type { RootState } from "../../app/store"

export interface Message {
    id: string,
    roomId: string,
    reciepentId: string,
    authorId: string,
    message: string
}

interface RoomId {
    connected: boolean,
    messages: Record<string, Message[]>
}

const initialState: RoomId = {
    connected: false,
    messages: {} as Record<string, Message[]>
}

export const sendMasseagetoServer = createAction<Message>('chat/messageReceived')

const MessageSlice = createSlice({
    name: 'messages',
    initialState,
    reducers: {
        addMessage(state, action: PayloadAction<Message>) {
            const { roomId } = action.payload
            
            if (!state.messages[roomId]) {
                state.messages[roomId] = []
            }

            state.messages[roomId].push(action.payload)

        },
        connectedUser(state, action: PayloadAction<string>) {
            state.connected = true
        },
        disconnectedUser(state) {
            state.connected = false
        }
    },
    extraReducers: builder => {
        builder.addCase(sendMasseagetoServer, (state, action) => {
            
        })
    }
})


export const { addMessage, connectedUser, disconnectedUser } = MessageSlice.actions

export type RootAction = ReturnType<typeof MessageSlice.actions[keyof typeof MessageSlice.actions]> | ReturnType<typeof sendMasseagetoServer>

export default MessageSlice.reducer

export const getAllMessages = (state: RootState) => state.chat
