import {apiSlice} from './apiSlice';

const authApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        login: builder.mutation({
            query: (payload) => {
                return {
                    url: `core/auth/token`,
                    method: 'POST',
                    body: payload,
                    params: {grantType: "password"}
                };
            },
        }),

        register: builder.mutation({
            query: (payload) => {
                return {
                    url: `identity/signup`,
                    method: 'POST',
                    body: payload,
                };
            },
        }),

        resetPassword: builder.mutation({
            query: (payload) => {
                return {
                    url: `identity/auth/password/reset`,
                    method: 'POST',
                    body: payload,
                };
            },
        }),

        getAllCountries: builder.query({
            query: (params) => ({
                url: 'identity/location/country',
                method: 'GET',
                params,
            }),
        }),

        getAllStates: builder.query({
            query: (params) => ({
                url: `identity/location/state/${params.countryId}`,
                method: 'GET',
            }),
        }),

        getNigerianCities: builder.query({
            query: (params) => ({
                url: `identity/location/city/${params.stateId}`,
                method: 'GET',
            }),
        }),

        verifySignupId: builder.query({
            query: (params) => ({
                url: `identity/id/verify`,
                method: 'GET',
                params
            }),
        }),

        submitOTP: builder.mutation({
            query: (payload) => {
                return {
                    url: `identity/auth/validate`,
                    method: 'PUT',
                    body: payload,
                };
            },
        }),

        sendOTP: builder.mutation({
            query: (payload) => {
                return {
                    url: `identity/auth/otp`,
                    method: 'POST',
                    body: payload,
                };
            },
        }),

        verifyUsername: builder.mutation({
            query: (payload) => {
                return {
                    url: `core/user/username/availability`,
                    method: 'POST',
                    body: payload,
                };
            },
        }),

        checkPassword: builder.mutation({
            query: (payload) => {
                return {
                    url: `identity/auth/validate`,
                    method: 'POST',
                    body: payload,
                };
            },
        }),

        getUserProfile: builder.query({
            query: (params) => ({
                url: `core/user/me`,
                method: 'GET',
                params
            }),
        }),

        getDeviceUserInformation: builder.query({
            query: (params) => ({
                url: `core/auth/device`,
                method: 'GET',
                params,
                credentials: "include"
            }),
        }),
    }),
});

export const {
    useLoginMutation,
    useRegisterMutation,
    useGetAllCountriesQuery,
    useGetAllStatesQuery,
    useGetNigerianCitiesQuery,
    useVerifySignupIdQuery,
    useSubmitOTPMutation,
    useSendOTPMutation,
    useVerifyUsernameMutation,
    useCheckPasswordMutation,
    useGetUserProfileQuery,
    useGetDeviceUserInformationQuery,
    useResetPasswordMutation
} = authApiSlice;
