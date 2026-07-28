import React, { useState } from 'react';
import './books.css'

export const Bookshelf = ({books}) => {
  const [openBookIndex, setOpenBookIndex] = useState(null)

  const handleBookClick = (index) => {
    setOpenBookIndex(openBookIndex === index ? null : index)
  }

  return (
<div className="relative w-full max-w-4xl mx-auto px-8 mt-12 select-none">
  {/* Dim overlay when a book is open to emphasize the active book */}
  {/* {openBookIndex !== null && (
    <div 
      className="fixed inset-0 bg-black/20 z-40 transition-opacity duration-500"
      onClick={() => setOpenBookIndex(null)}
    />
  )} */}
      <div className="flex items-end h-[250px] relative overflow-visible">
      {books.map((book, index) => {
        const isOpen = openBookIndex === index;
        return (
          <div 
              key={index}
              onClick={() => handleBookClick(index)}
              className={`relative flex justify-center items-center transition-all duration-500 cursor-pointer 
                          origin-bottom-left preserve-3d
                          ${isOpen ? 'z-50' : 'hover:-translate-y-4'}`}
              style={{
                // Drop inline styles if NOT open, switch to custom animation styles if open
                transform: isOpen ? 'none' : `rotate(${book.rotation}deg)`,
                marginLeft: isOpen ? `${book.marginLeft + 20}px` : `${book.marginLeft}px`, 
                marginRight: isOpen ? '380px' : '0px', // Push neighboring books away to clear room for the open pages
                perspective: '1000px'
              }}
            >
              {/* 3D BOOK WRAPPER CONTAINER */}
              <div className={`relative w-[45px] h-[200px] transition-transform duration-700 preserve-3d
                              ${isOpen ? 'book-opened-state' : ''}`}>
                
                {/* FRONT / SPINE OF THE BOOK */}
                <div className={`${isOpen ? 'hidden' : 'block'} absolute inset-0 backface-hidden z-20 flex items-center justify-center`}>
                  <img 
                    src={`books/${book.image}`} 
                    alt={book.title} 
                    className="block w-[45px] h-[200px]"
                  />
                  <span 
                    className={`absolute font-mono text-xs ${book.fontColor} tracking-wider text-ellipsis overflow-hidden max-h-[160px]`}
                    style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
                  >
                    {book.title}
                  </span>
                  
                </div>

                {/* INSIDE PAGES (Revealed when spine flips left) */}
                <div className="absolute bottom-0 left-0 w-[380px] h-[180px] origin-left 
                                transition-transform duration-500 delay-300 opacity-0 pointer-events-none inside-pages bg-[url(open_book.png)] bg-contain bg-center grid grid-cols-2 gap-2" >
                  <div className="pl-4">
                    <h3 className="font-bold text-sm text-stone-800 border-b pb-1 mb-2 truncate">Title</h3>
                    <p>{book.title}</p>
                  </div>
                  <div className="pr-4 py-4">
                  <p className="text-xs text-stone-600 font-serif leading-relaxed overflow-y-auto max-h-[120px]">
                    {book.description}
                  </p>
                  <a 
                    href={book.url} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="absolute bottom-3 right-4 text-[10px] text-blue-600 hover:underline"
                    onClick={(e) => e.stopPropagation()} // Stop link click from closing the book
                  >
                    Visit Link →
                  </a>
                  </div>
                </div>

              </div>
            </div>
        )}
      )}
      </div>
      
    </div>
  )
}

