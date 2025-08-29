import { configureStore } from "@reduxjs/toolkit";
import {FLUSH, PAUSE, PERSIST, persistReducer, persistStore, PURGE, REGISTER, REHYDRATE} from "redux-persist";
import storage from 'redux-persist/lib/storage'
import { rootReduser, type RootStateR } from "./redusers";
import { createEpicMiddleware, type EpicMiddleware } from "redux-observable";
import type { RootAction } from "../features/ChatSlice.ts/ChatSlice";
import { rootEpic } from "./rootEpic/rootEpic";


const persistConfig = {
    key: 'root',
    storage,
    whitlist: ['auth', 'users']
}

const epicMiddleware: EpicMiddleware<RootAction, RootAction, RootStateR> = createEpicMiddleware<RootAction, RootAction, RootStateR>()

const persistedReducer = persistReducer<RootStateR>(persistConfig, rootReduser)

export const store = configureStore({
    reducer: persistedReducer,
    middleware : (getDefaultMiddleware) => getDefaultMiddleware(
        {
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }
    ).concat(epicMiddleware)
})

epicMiddleware.run(rootEpic)

export const persistor = persistStore(store)

export type AppStore = typeof store;

export type AppDispatch = typeof store.dispatch;

export type RootState = ReturnType<typeof store.getState>