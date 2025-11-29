import { useState } from "react"
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query"
import "./App.css"
import { useGetPostsQuery, useCreatePostsMutation } from "./services/jsonPlaceholderApi"

export const App = () => {
  const [newPost, setNewPost] = useState({ title: '', body: '' })

  const { data, error, isLoading } = useGetPostsQuery(undefined)
  const [createPost, { isLoading: isCreating , error: createPostError }] = useCreatePostsMutation()

  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error: {(error as FetchBaseQueryError).status}</div>

  if (isCreating) return <div>Creating post...</div>
  if (createPostError) return <div>There was an error creating the post: {(createPostError as FetchBaseQueryError).status}</div>

  const handleCreatePost = async () => {
    const result = await createPost(newPost)
    if (result.error) {
      console.error(result.error)
    } else {
      alert('Post created successfully')
      setNewPost({ title: '', body: '' })
    }
  }

  return (
   <div className="App">
    <div>
      <input type="text" placeholder="Title" value={newPost.title} onChange={(e) => { setNewPost({ ...newPost, title: e.target.value }) }} />
      <input type="text" placeholder="Body" value={newPost.body} onChange={(e) => { setNewPost({ ...newPost, body: e.target.value }) }} />
       <button onClick={() => { void handleCreatePost() }}>Create Post</button>
    </div>

    <h1>Posts</h1>
    {data?.map((post) => <div key={post.id}>{post.title}</div>)}
   
  </div>
  )
}
