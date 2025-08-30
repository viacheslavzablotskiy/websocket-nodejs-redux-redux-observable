import React, { useEffect, useLayoutEffect } from "react"
import { useAppDispatch, useAppSelector } from "../../app/hook"
import { getCurrentUser } from "../AuthSlice/authSlise"
import { useParams } from "react-router-dom"
import { addMessage, connectedUser, disconnectedUser, sendMasseagetoServer } from "./ChatSlice"
import { nanoid } from "@reduxjs/toolkit"



interface AddMessageFields extends HTMLFormControlsCollection {
    message: HTMLInputElement
}

interface AddFormMessage extends HTMLFormElement {
    readonly elements: AddMessageFields
}

const SingleChat = () => {
    const {userId} = useParams()
    const currentUser = useAppSelector(getCurrentUser)
    const allMessages = useAppSelector(state => state.chat)
    const dispatch = useAppDispatch()
    const roomId = [userId, currentUser].sort().join('')

    
    useEffect(() => {
        dispatch(connectedUser(roomId))
        return () => { dispatch(disconnectedUser()) }
    }, [dispatch])

    console.log(allMessages);
    console.log(allMessages.connected);
    console.log(roomId);
    
    
    

    const messagesCurrentRoom = allMessages?.messages[roomId]

    
    let navContent: React.ReactNode | null = null

    if (!messagesCurrentRoom) {
        navContent = <h1>There is not any messages</h1>
    } else {
        navContent = messagesCurrentRoom.slice(-5).map(message => (
        <article key={message.id}>
            <h2>{message.authorId}</h2>
            <p>{message.message}</p>
        </article>
    ))
    }

    const handleSubmit = (e: React.FormEvent<AddFormMessage>) => {
        e.preventDefault()

        const {elements} = e.currentTarget

        const message = elements.message.value
        console.log(message);
        
        
        if (message) {
            dispatch(sendMasseagetoServer({
                id: nanoid(),
                roomId: roomId,
                authorId: currentUser!,
                reciepentId: userId!,
                message: message
            }))
        }
    }

    return <section>
        <h1>Chat</h1>
        {navContent}
        {''}
        <form onSubmit={handleSubmit}>
            <label htmlFor="message">Massage:</label><input id="message"  type="text" name='message' required/>
            <button type="submit">Send</button>
        </form>
    </section>

}

export default SingleChat