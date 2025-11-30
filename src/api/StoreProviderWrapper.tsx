"use client"

import React, {useRef} from 'react';
import {Provider} from 'react-redux';
import {AppStore, makeStore} from "@/api/store";
import {persistStore} from "redux-persist";
import {PersistGate} from "redux-persist/integration/react";

export function Providers({children}: { children: React.ReactNode }) {

    const storeRef = useRef<AppStore>(null)
    if (!storeRef.current) {
        storeRef.current = makeStore()
    }
    const persistor = persistStore(storeRef.current);

    return (
        <Provider store={storeRef.current}>
            <PersistGate loading={null} persistor={persistor}>
                {children}
            </PersistGate>
        </Provider>
    );
}

export default Providers;
