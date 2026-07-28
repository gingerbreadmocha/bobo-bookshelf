import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Bookshelf } from './components/books.jsx'
import computeShelfLayout from './components/computeShelfLayout.jsx'
import createBookObject from './components/createBookObject.jsx'
import { fakeData } from './data.js'

const fakeBooks = computeShelfLayout(fakeData.map((item, index) => createBookObject({title: item.title, description: item.description, url: item.url, index} )))

function App() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [bookmarks, setBookmarks] = useState(fakeBooks);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    console.log('submitting....')

    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:3001/metadata", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      const newBook = createBookObject({title: data.title || '', description: data.description || '', url, index: bookmarks.length})


      setBookmarks(prevBookmarks => computeShelfLayout([...prevBookmarks, newBook]));
    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  }

  return (
    <>
   <div className="min-h-screen py-10 bg-white">
      <div className="flex flex-col justify-center w-full bg-white py-8">

        <form onSubmit={handleSubmit} className="w-[500px] flex m-auto mt-6 space-y-4 text-center justify-center gap-3">
            <label className="block text-lg font-medium text-center justify-center m-auto">
               URL
            </label>

            <input
              type="text"
              placeholder="https://react.dev"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full rounded-xl border border-stone-300 px-4 py-3 m-auto focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
            />

          <button
            type="submit"
            disabled={loading}
            className="rounded-full bg-slate-500 p-3 font-medium text-white transition hover:bg-slate-600 disabled:opacity-50"
          >
            {loading ? "..." : "+"}
          </button>
        </form>

        {error && (
          <div className="mt-6 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </div>
        )}

        <Bookshelf books={bookmarks}/>

        <img src="shelf.png" className="w-full"/>
        </div>
        </div>
    </>
  )
}

export default App
