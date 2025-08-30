import { ofType, type Epic } from "redux-observable";
import { addMessage, connectedUser, disconnectedUser, sendMasseagetoServer, type RootAction } from "../../features/ChatSlice.ts/ChatSlice";
import type { RootStateR } from "../redusers";
import { webSocket, type WebSocketSubject } from "rxjs/webSocket";
import { EMPTY, filter, ignoreElements, map, mergeMap, NEVER, switchMap, takeUntil, tap } from "rxjs";
import type { Message } from "../../features/ChatSlice.ts/ChatSlice";
import type { Observable } from "@reduxjs/toolkit";


interface MessageServer {
    type: 'messages',
    content: Message;
}

interface JoinServer {
    type: 'join',
    roomId: string;
}

type NewServer = MessageServer | JoinServer;


let socket$: WebSocketSubject<NewServer> | null = null

export const ConnectionSocket: Epic<RootAction, RootAction, RootStateR> = (action$, state$) => {
    return action$.pipe(
            ofType(connectedUser.type),
            tap(() => {
                console.log('WS conencted');
            }),
            switchMap((action) => {
                socket$ = webSocket<NewServer>('ws://localhost:8080')

                socket$.next({type: 'join', roomId: action.payload})

                return socket$?.pipe(
                    filter((message): message is MessageServer => message.type === 'messages'),
                    map((message) => addMessage(message.content)),
                    takeUntil(action$.pipe(
                        ofType(disconnectedUser.type),
                        tap(() => socket$?.complete())
                    ))
                )})
    )
}

export const sendingMessage: Epic<RootAction, RootAction, RootStateR> = (action$, state$) => {
    return action$.pipe(
        ofType(sendMasseagetoServer.type),
        tap((action) => {
            socket$?.next({type: 'messages', content: (action.payload) as Message})
        }),
        ignoreElements()
    )
}
