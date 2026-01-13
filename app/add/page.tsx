"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"



export default function Add(){

const [title,setTitle] = useState("")
const [content,setContent] = useState("")
const router = useRouter()

const addBlog = async ()=>{
  if(!title || !content){
    alert("fill the form completely!!!")
  }else{
    //api call
    const res = await fetch('/api/items',{
      method:"POST",
      headers: { "Content-Type": "application/json" },
      body:JSON.stringify({title,content})
    })
    if(res.status==201){
    alert("blog added sucessfully")
    router.push("/")
    }
  }
}

    return(
        <main className="bg-gray-500 p-10">
            <div className="max-w-xl mx-auto p-6 rounded shadow">
                <h1 className="text-2xl font-bold text-center">Add Blog</h1>
                <div>
                    <input className="border p-2 w-full mb-2" value={title} onChange={e=>setTitle(e.target.value)} type="text" placeholder="Title" required />
                    <textarea className="border p-2 w-full mb-2" value={content} onChange={e=>setContent(e.target.value)} placeholder="Content" required></textarea>
                    <button onClick={addBlog} className="bg-green-500 text-white rounded text-center">Publish</button>
                </div>
            </div>
        </main>
    )
}