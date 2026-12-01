import { apiSlice } from '../apiBaseService/baseApiQuery';

export const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: 'login',
        method: 'POST',
        body: { ...credentials },
      }),
    }),
    createUser: builder.mutation({
      query: (body) => ({
        url: 'register',
        method: 'POST',
        body,
      }),
    }),
    updateUserPhoto: builder.mutation({
      query: (body) => ({
        url: 'update-photo',
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['User', 'Photo'],
    }),
    updateUserDetails: builder.mutation({
      query: (body) => ({
        url: 'user-update',
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['User', 'Photo'],
    }),
    getUserPhoto: builder.query({
      query: (id) => `/user-photo/${id}`,
      providesTags: ['Photo'],
      keepUnusedDataFor: 300,
    }),
    getUser: builder.query({
      query: (id) => `/user/${id}`,
      providesTags: ['User'],
      keepUnusedDataFor: 300,
    }),
  }),
});

export const {
  useLoginMutation,
  useCreateUserMutation,
  useGetUserPhotoQuery,
  useUpdateUserPhotoMutation,
  useUpdateUserDetailsMutation,
  useGetUserQuery,
} = authApi;
