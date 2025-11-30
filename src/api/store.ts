import {combineReducers, configureStore} from '@reduxjs/toolkit'
import {
    FLUSH,
    PAUSE,
    PERSIST,
    persistReducer,
    PURGE,
    REGISTER,
    REHYDRATE,
} from 'redux-persist';
import {apiSlice} from "./apiSlice";
import storage from "redux-persist/lib/storage";
import authReducer from './AuthSlices';

const persistConfig = {
    key: "root",
    storage,
    whitelist: ["auth", 'paychat'],
    blacklist: ['api']
};

const rootReducer = combineReducers({
    api: apiSlice.reducer,
    auth: authReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const makeStore = () => {
    return configureStore({
        reducer: persistedReducer,
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware({
                serializableCheck: {
                    ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
                },
            }).concat(apiSlice.middleware),
        devTools: process.env.NODE_ENV !== 'production',
    })
}

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']


