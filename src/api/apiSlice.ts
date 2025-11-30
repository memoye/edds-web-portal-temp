import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {baseUrl} from "@/api/baseUrl";
import {RootState} from "@/api/store";

const baseQuery = fetchBaseQuery({
    baseUrl: baseUrl,
    credentials: 'include',
    prepareHeaders: (headers, {getState}) => {
        const state = getState() as RootState;

        const token = state.auth.token;
        const tokenExpiry = state.auth.tokenExpiry;

        if (
            !headers.has("authorization") &&
            token &&
            new Date(tokenExpiry) > new Date() &&
            !headers.has("skip")
        ) {
            headers.set("authorization", `Bearer ${token}`);
        }

        return headers;
    },
});

export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: baseQuery,
    endpoints: () => ({}),
    keepUnusedDataFor: 0,
    refetchOnFocus: true,
    refetchOnMountOrArgChange: true
});


