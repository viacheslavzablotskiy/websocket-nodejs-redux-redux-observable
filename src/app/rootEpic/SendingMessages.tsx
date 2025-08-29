import { ofType, type Epic } from "redux-observable";
import { addMessage, connectedUser, disconnectedUser, sendMasseagetoServer, type RootAction } from "../../features/ChatSlice.ts/ChatSlice";
import type { RootStateR } from "../redusers";
import { webSocket, type WebSocketSubject } from "rxjs/webSocket";
import { ignoreElements, map, mergeMap, switchMap, takeUntil, tap } from "rxjs";
import type { Message } from "../../features/ChatSlice.ts/ChatSlice";


let socket$: WebSocketSubject<unknown> | null = null

export const ConnectionSocket: Epic<RootAction, RootAction, RootStateR> = (action$, state$) => {
    return action$.pipe(
            ofType(connectedUser.type),
            tap(() => {
                console.log('reload');
                
            }),
            switchMap(() => {
                socket$ = webSocket('ws://localhost:8080')

                return socket$?.pipe(
                    map((message) => addMessage(message as Message)),
                    takeUntil(action$.pipe(ofType(disconnectedUser.type)))
                )})
    )
}

export const sendingMessage: Epic<RootAction, RootAction, RootStateR> = (action$, state$) => {
    return action$.pipe(
        ofType(sendMasseagetoServer.type),
        tap((action) => {
            socket$?.next(action.payload)
        }),
        ignoreElements()
    )
}
