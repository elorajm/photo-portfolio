// images.js
// This file stores all the information about my photos.
// Each photo has a file path, title, caption, and category.
// The Gallery component imports this list to display them on the page.

//  Step 1: Define my categories.
// I can add or remove categories as needed.
// "all" will always show everything.
export const CATEGORIES = ["all", "nature", "animals", "travel"]; 
// TODO: feel free to add more like "portraits", "city", "macro", etc.

//  Step 2: Define my photo data.
// Each photo object includes its location, title, short caption, and category.
export const IMAGES = [
  {
    //  Image 1
    src: "/images/nature/weather.jpg", // Path from the 'public' folder (don’t include 'public' in the path)
    title: "A light Breeze",
    caption: "South Dakota Tornado.",
    category: "nature",
  },
  {
    //  Image 2
    src: "/images/animals/dog.jpg",
    title: "Lake Days",
    caption: "Dogs enjoying a sunny day in the lake.",
    category: "animals",
  },
  {
    //  Image 3
    src: "/images/travel/boats.jpg",
    title: "Out on the Water",
    caption: "Sailing through the waves.",
    category: "travel",
  },
  // TODO: To add more photos
  /*
  Example:
  {
    src: "/images/nature/my-flower.jpg",
    title: "Spring Bloom",
    caption: "Wildflowers outside the park entrance.",
    category: "nature",
  },
  */
];
