const computeShelfLayout = (booksArray) => {
    const w = 61;  
    const h = 200; 
  
    return booksArray.map((book, index) => {
      const rad = Math.abs(book.rotation) * (Math.PI / 180);
      const isLeaning = book.rotation < 0;
      const leftIntrusion = isLeaning ? h * Math.sin(rad) : 0; 
      
      let marginLeft = 0;
  
      if (index > 0) {
        const prevBook = booksArray[index - 1];
        const prevRad = Math.abs(prevBook.rotation) * (Math.PI / 180);
        const prevLeaning = prevBook.rotation < 0;
        const prevRightShift = prevLeaning ? h * Math.sin(prevRad) : 0;
  
        if (isLeaning) {
          if (!prevLeaning) {
            marginLeft = leftIntrusion;
          } else {
            marginLeft = Math.max(0, leftIntrusion - prevRightShift);
          }
        }
      } else {
        marginLeft = isLeaning ? leftIntrusion : 0;
      }
  
      return {
        ...book,
        marginLeft: marginLeft
      };
    });
  }

  export default computeShelfLayout;