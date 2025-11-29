import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

type Post = {
  id: number
  title: string
  body: string
}

type CreatePostInput = Omit<Post, "id">

export const jsonPlaceholderApi = createApi({
  reducerPath: "jsonPlaceholderApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://jsonplaceholder.typicode.com" }),
  keepUnusedDataFor: 20, // keep the data for 20 seconds
  refetchOnFocus: true, // refetch the data when the user focuses on the window
  refetchOnReconnect: true, // refetch the data when the user reconnects to the internet
  endpoints: (builder) => ({
    getPosts: builder.query<Post[], undefined>({
      query: () => "/posts",
    }),
    createPosts: builder.mutation<Post, CreatePostInput>({
      query: (post) => ({
        url: "/posts",
        method: "POST",
        body: post,
      }),
    }),
  }),
})

export const { useGetPostsQuery, useCreatePostsMutation } = jsonPlaceholderApi
