const BOOK_IMAGES = [
    'beige.png', 'blue_green.png', 'blue.png', 'brown.png', 
    'gray.png', 'green.png', 'light_green.png', 'olive.png', 
    'orange.png', 'red_orange.png', 'turqoise.png', 'white.png'
  ];

const FONT_COLORS = ['text-stone-100', 'text-gray-900']

const LIGHT_FONT_BOOKS = ['blue.png', 'brown.png', 'gray.png']

const createBookObject = ({title, description, url, index}) => {
  const image = BOOK_IMAGES[index % BOOK_IMAGES.length]; 
  const shouldLean = Math.random() < 0.3; 
  const rotation = shouldLean ? -(Math.random() * 45) : 0;
  const fontColor = LIGHT_FONT_BOOKS.includes(image) ? 'text-slate-50' : 'text-slate-900';

  return { title, description, url, image, rotation, marginLeft: 0, fontColor };
}

export default createBookObject;