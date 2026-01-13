
import { headers } from "next/headers";
import Link from "next/link";

interface Blog{
  _id:string,
  title:string,
  content:string
}

async function getBlogs() {
  const host = (await headers()).get("host");
  const res = await fetch(`http://${host}/api/items`, {
    cache: "no-store",
  });
  return res.json();
}


export default async function Home() {

const blogs = await getBlogs();

  return (
    <main className="min-h-screen p-10">
      <div className="max-w-xl mx-auto space-y-2">
        <h1 className="font-bold text-2xl text-center">Blogs</h1>
        <Link href="/add" className="font-extrabold no-underline">Add Blog</Link>
        {
          blogs?.length>0 ?
          blogs?.map((blog:Blog)=>(
            <div key={blog._id} className="bg-gray-500">
              <h3 className="text-2xl font-bold">{blog.title}</h3>
              <p>{blog.content.slice(0, 100)}...</p>
              <Link href={`/items/${blog._id}`}>Read More</Link>
            </div>
          ))
          :
          <p>nothing to display</p>
        }
    </div>
    </main>
  );
}
