import Link from "next/link";
import { headers } from "next/headers";

async function getBlog(id: string) {
  const host = (await headers()).get("host");
  const res = await fetch(`http://${host}/api/items/${id}`, {
    cache: "no-store",
  });
  return res.json();
}

export default async function BlogDetails({ params }: { params: Promise<{ id: string}>}){

    const {id} = await params
    const blog = await getBlog(id);

    return(
        <main className="min-h-screen p-10">
            <div className="max-w-2xl mx-auto bg-gray-500 p-6 rounded shadow">
                <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>
                <p className="text-md">{blog.content}</p>

                <Link href="/" className="hover:underline text-blue-500 font-bold">Back to Blogs</Link>
            </div>
        </main>
    )
}