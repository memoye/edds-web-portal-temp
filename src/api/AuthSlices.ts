import {createSlice} from '@reduxjs/toolkit';
import {jwtDecode} from "jwt-decode";

export interface MyJwtPayload {
    exp: number;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    name: string;
    email: string;
    status: number;
    akuId: string;
    userType: string
}

interface AuthState {
    user: TokenUser;
    token: string | null;
    refresh: string | null;
    tokenExpiry: string;
    refreshExpiry: string;
    lastActivity: number;
    username: string | null;
    defaultCurrency: string | null
}

interface TokenUser {
    firstName: string;
    lastName: string;
    phoneNumber: string;
    fullName: string;
    email: string;
    status: number;
    akuId?: string;
    userType?: string;
}

const initialState: AuthState = {
    user: {} as TokenUser,
    token: null,
    refresh: null,
    tokenExpiry: new Date().toISOString(),
    refreshExpiry: new Date().toISOString(),
    lastActivity: new Date().getTime(),
    username: null,
    defaultCurrency: null
};


const authSlice = createSlice({
    name: 'auth',
    initialState: initialState,

    reducers: {
        setCredentials: (state, action) => {
            const {access_token, refresh_token} = action.payload;
            const {
                exp,
                firstName,
                lastName,
                name,
                email,
                phoneNumber,
                status,
                akuId,
                userType
            } = jwtDecode<MyJwtPayload>(access_token);

            state.token = access_token;
            state.refresh = refresh_token;
            state.user = {
                firstName,
                lastName,
                fullName: name,
                email,
                phoneNumber,
                status,
                akuId,
                userType: userType ?? 'PERSONAL',
            };
            state.tokenExpiry = new Date(exp * 1000).toISOString();
        },

        setUserName: (state, action) => {
            state.username = action.payload;
        },

        setDefaultCurrency: (state, action) => {
            state.defaultCurrency = action.payload;
        },

        logout: (state) => {
            state.user = {} as TokenUser;
            state.token = null;
            state.refresh = null;
            state.tokenExpiry = new Date().toISOString();
            state.refreshExpiry = new Date().toISOString();
            state.lastActivity = new Date().getTime();
            state.username = null
            state.defaultCurrency = null;

        },

        activity: (state, action) => {
            state.lastActivity = action.payload;
        },

    },
});

export const {
    setCredentials,
    logout,
    activity,
    setUserName, setDefaultCurrency
} = authSlice.actions;

export const authActions = authSlice.actions;
export default authSlice.reducer;
