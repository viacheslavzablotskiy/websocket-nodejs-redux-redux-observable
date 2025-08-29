import { combineEpics, type Epic } from "redux-observable";
import type { RootAction } from "../../features/ChatSlice.ts/ChatSlice";
import type { RootStateR } from "../redusers";
import { ConnectionSocket, sendingMessage } from "./SendingMessages";


export type EpicRoot = Epic<RootAction, RootAction, RootStateR>

export const rootEpic: EpicRoot = combineEpics(
    ConnectionSocket,
    sendingMessage
)