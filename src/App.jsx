// import React from "react";
// import MyPhoto1 from "./assets/img1.png";
// import MyPhoto2 from "./assets/img 2.png";
// import MyPhoto3 from "./assets/img 3.png";
// import MyPhoto4 from "./assets/img 4.png";
// import MyPhoto5 from "./assets/img5.png";
// import MyPhoto6 from "./assets/img6.png";
// import MyPhoto7 from "./assets/img7.png";
// import MyPhoto8 from "./assets/img8.png";
// import List from "./compnent/nav/List";
// import Cards from "./compnent/nav/List";

// function App() {
//   return (
//     <div>
//       <div class="ms-14 mt-10 mb-1">
//         <h2 class="font-bold  text-2xl">
//           Explore <span class=" font-bold text-purple-500 ">Skill Courese</span>
//         </h2>
//         <p
//           class="text-gray-500
//         "
//         >
//           online video courese with new additions published every momth
//         </p>
//       </div>

//       <div class=" m-10 container grid justify-center items-center  grid-cols-1 grid-rows-3 gap-4  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
//         <div class="Card container max-w-sm rounded shadow-lg bg-white  p-4">
//           <img class=" w-full rounded " src={MyPhoto1} alt="" />
//           <h5>Content writing</h5>
//           <p>
//             4.9 <span class="text-yellow-400 text-2xl">⭐</span>
//             <span class="font-thin">(31)</span> .8{" "}
//             <span class="font-thin">hour</span>
//           </p>
//           <a class="text-purple-500 pt-3" href="#">
//             Enrol today
//           </a>
//         </div>

//         <div class="Card container max-w-sm rounded shadow-lg bg-white  p-4">
//           <img class=" w-full rounded " src={MyPhoto2} alt="" />
//           <h5>Content writing</h5>
//           <p>
//             4.9 <span class="text-yellow-400 text-2xl">⭐</span>
//             <span class="font-thin">(31)</span> .8{" "}
//             <span class="font-thin">hour</span>
//           </p>
//           <a class="text-purple-500 pt-3" href="#">
//             Enrol today
//           </a>
//         </div>
//         <div class="Card container max-w-sm rounded shadow-lg bg-white  p-4">
//           <img class=" w-full rounded " src={MyPhoto3} alt="" />
//           <h5>Content writing</h5>
//           <p>
//             4.9 <span class="text-yellow-400 text-2xl">⭐</span>
//             <span class="font-thin">(31)</span> .8{" "}
//             <span class="font-thin">hour</span>
//           </p>
//           <a class="text-purple-500 pt-3" href="#">
//             Enrol today
//           </a>
//         </div>
//         <div class="Card container max-w-sm rounded shadow-lg bg-white  p-4">
//           <img class=" w-full rounded " src={MyPhoto4} alt="" />
//           <h5>Content writing</h5>
//           <p>
//             4.9 <span class="text-yellow-400 text-2xl">⭐</span>
//             <span class="font-thin">(31)</span> .8{" "}
//             <span class="font-thin">hour</span>
//           </p>
//           <a class="text-purple-500 pt-3" href="#">
//             Enrol today
//           </a>
//         </div>
//         <div class="Card container max-w-sm rounded shadow-lg bg-white  p-4">
//           <img class=" w-full rounded " src={MyPhoto5} alt="" />
//           <h5>Content writing</h5>
//           <p>
//             4.9 <span class="text-yellow-400 text-2xl">⭐</span>
//             <span class="font-thin">(31)</span> .8{" "}
//             <span class="font-thin">hour</span>
//           </p>
//           <a class="text-purple-500 pt-3" href="#">
//             Enrol today
//           </a>
//         </div>
//         <div class="Card container max-w-sm rounded shadow-lg bg-white  p-4">
//           <img class=" w-full rounded " src={MyPhoto6} alt="" />
//           <h5>Content writing</h5>
//           <p>
//             4.9 <span class="text-yellow-400 text-2xl">⭐</span>
//             <span class="font-thin">(31)</span> .8{" "}
//             <span class="font-thin">hour</span>
//           </p>
//           <a class="text-purple-500 pt-3" href="#">
//             Enrol today
//           </a>
//         </div>
//         <div class="Card container max-w-sm rounded shadow-lg bg-white  p-4">
//           <img class=" w-full rounded " src={MyPhoto7} alt="" />
//           <h5>Content writing</h5>
//           <p>
//             4.9 <span class="text-yellow-400 text-2xl">⭐</span>
//             <span class="font-thin">(31)</span> .8{" "}
//             <span class="font-thin">hour</span>
//           </p>
//           <a class="text-purple-500 pt-3" href="#">
//             Enrol today
//           </a>
//         </div>
//         <div class="Card container max-w-sm rounded shadow-lg bg-white  p-4">
//           <img class=" w-full rounded " src={MyPhoto8} alt="" />
//           <h5>Content writing</h5>
//           <p>
//             4.9 <span class="text-yellow-400 text-2xl">⭐</span>
//             <span class="font-thin">(31)</span> .8{" "}
//             <span class="font-thin">hour</span>
//           </p>
//           <a class="text-purple-500 pt-3" href="#">
//             Enrol today
//           </a>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;

// function App() {
//   // Hardcoded login status for demonstration purposes
//   const isLoggedIn = false; // Change to false to test the logged-out state
//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
//       <h1 className="text-3xl font-bold mb-4">
//         {isLoggedIn ? "Welcome back!" : "Please sign in"}
//       </h1>
//       {isLoggedIn ? (
//         <button
//           onClick={() => alert("You have logged out.")}
//           className="px-4 py-2 bg-red-500 text-white font-semibold rounded hover:bg-red-600 transition duration-300"
//         >
//           Logout
//         </button>
//       ) : (
//         <button
//           onClick={() => alert("You have logged in.")}
//           className="px-4 py-2 bg-blue-500 text-white font-semibold rounded hover:bg-blue-600 transition duration-300"
//         >
//           Login
//         </button>
//       )}
//       {/* Additional content that only shows when the user is logged in */}
//       {isLoggedIn && (
//         <p className="mt-4 text-gray-700">
//           Thank you for logging in. Enjoy your stay!
//         </p>
//       )}
//     </div>
//   );
// }
// export default App;

// function App() {
//   return (
//     <div className="flex flex-col items-center space-y-4 p-6 bg-gray-100 min-h-screen">
//       <UserCard
//         name="Alice Johnson"
//         age={28}
//         bio="A passionate web developer with a love for creating beautiful and functional websites."
//       />
//       <UserCard
//         name="Bob Smith"
//         age={32}
//         bio="An experienced software engineer who enjoys solving complex problems and mentoring others."
//       />
//       <UserCard
//         name="Charlie Brown"
//         age={26}
//         bio="A graphic designer with a knack for creating stunning visual content."
//       />
//     </div>
//   );
// }
// export default App;

// import { useState } from "react";
// import "./App.css";
// import "bootstrap/dist/css/bootstrap.min.css";
// function App() {
//   const items = ["First Item", "Second Item", "Third Item"];
//   const [activeIndex, setActiveIndex] = useState(null);
//   const handleItemClick = (index) => {
//     setActiveIndex(index);
//   };
//   return (
//     <>
//       <section className="card-container">
//         <div className="container mt-5">
//           <ul className="list-group">
//             {items.map((item, index) => (
//               <li
//                 key={index}
//                 className={
//                   activeIndex === index
//                     ? "list-group-item active"
//                     : "list-group-item"
//                 }
//                 onClick={() => handleItemClick(index)}
//               >
//                 {item}
//               </li>
//             ))}
//           </ul>
//         </div>
//       </section>
//     </>
//   );
// }
// export default App;

// import Alert from "react-bootstrap/Alert";
// import { FaAd, FaMinus, FaPlus } from "react-icons/fa";
// import { useState } from "react";
// function App() {
//   const [currentState, setCurrentState] = useState(0);
//   const [error, setError] = useState(null);
//   function handleCounterPlus() {
//     setCurrentState((prevState) => prevState + 1);
//     setError(null);
//   }
//   function handleCounterMinus() {
//     if (currentState > 1) {
//       setCurrentState(currentState - 1);
//     } else {
//       setError("Sorry Your Counter should be Greater then 0 plz");
//     }
//   }
//   return (
//     <>
//       <div className="mt-5 container">
//         <h4>Counter Number</h4>
//         {error && <h5 className="alert alert-danger">{error}</h5>}
//         <hr />
//         <h3
//           style={{
//             textAlign: "center",
//             backgroundColor: "orange",
//             padding: "23px",
//             color: "white",
//           }}
//         >
//           {currentState}
//         </h3>
//         <div style={{ display: "flex", justifyContent: "space-between" }}>
//           <button className="btn btn-info" onClick={handleCounterPlus}>
//             <FaPlus /> Pluse
//           </button>
//           <button className="btn btn-danger" onClick={handleCounterMinus}>
//             <FaMinus /> Minus
//           </button>
//         </div>
//       </div>
//     </>
//   );
// }
// export default App;
// import React, { useRef } from "react";

// function App() {
//   const userInputRef = useRef(null);
//   const passwordInputRef = useRef();
//   const data = { name: "", password: 0 };
//   const handleSubmit = (event) => {
//     event.preventDefault();
//     data.name = userInputRef.current.value;
//     data.password = passwordInputRef.current.value;
//     console.log(data);
//   };
//   return (
//     <div>
//       <div>
//         <form onSubmit={handleSubmit}>
//           <input ref={userInputRef} type="text" placeholder="Enter UserName" />
//           <input
//             ref={passwordInputRef}
//             type="text"
//             placeholder="Enter UserName"
//           />
//           <button type="submit"></button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default App;

// import React from "react";
// import {
//   FaFacebookF,
//   FaInstagram,
//   FaTwitter,
//   FaLinkedinIn,
// } from "react-icons/fa";

// export default function Footer() {
//   return (
//     <footer className="bg-[#4B8B8C] text-white py-10">
//       <div className="max-w-6xl mx-auto px-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
//         <div>
//           <h2 className="text-lg font-bold">DomizO</h2>
//           <p className="text-sm mt-2">
//             Modern furniture for modern living - designed with comfort crafted
//             care
//           </p>
//           <div className="flex space-x-4 mt-4 text-xl">
//             <a href="#">
//               <FaFacebookF />
//             </a>
//             <a href="#">
//               <FaInstagram />
//             </a>
//             <a href="#">
//               <FaTwitter />
//             </a>
//             <a href="#">
//               <FaLinkedinIn />
//             </a>
//           </div>
//         </div>

//         <div>
//           <h3 className="font-semibold mb-3">Domizo</h3>
//           <ul className="space-y-2 text-sm">
//             <li>
//               <a href="#">About</a>
//             </li>
//             <li>
//               <a href="#">Product</a>
//             </li>
//             <li>
//               <a href="#">Discover</a>
//             </li>
//             <li>
//               <a href="#">Contact</a>
//             </li>
//           </ul>
//         </div>

//         <div>
//           <h3 className="font-semibold mb-3">Support</h3>
//           <ul className="space-y-2 text-sm">
//             <li>
//               <a href="#">Cart</a>
//             </li>
//             <li>
//               <a href="#">Login</a>
//             </li>
//             <li>
//               <a href="#">Condition</a>
//             </li>
//             <li>
//               <a href="#">Pricey</a>
//             </li>
//           </ul>
//         </div>

//         <div>
//           <h3 className="font-semibold mb-3">Categories</h3>
//           <ul className="space-y-2 text-sm">
//             <li>
//               <a href="#">All Furniture</a>
//             </li>
//             <li>
//               <a href="#">Furniture</a>
//             </li>
//             <li>
//               <a href="#">Wallpaper</a>
//             </li>
//             <li>
//               <a href="#">Addition</a>
//             </li>
//           </ul>
//         </div>
//       </div>

//       <div className="border-t border-white mt-10 pt-4 text-center text-xs">
//         2025 Domizo All Rights Reserved
//       </div>
//     </footer>
//   );
// }

// App.jsx;

// import React from "react";

// export default function App() {
//   const trendingProducts = [
//     { name: "Circular Coffee Table", price: "$380", img: "/chair.png" },
//     { name: "Reading Chair", price: "$380", img: "/chair.png" },
//     { name: "Circular Coffee Table", price: "$380", img: "/chair.png" },
//     { name: "Afternoon Coat Hanger", price: "$380", img: "/chair.png" },
//   ];

//   const blogs = [1, 2, 3];

//   return (
//     <div className="font-sans">
//       {/* Navbar */}
//       <nav className="flex justify-between items-center max-w-7xl mx-auto px-5 py-4">
//         <div className="text-2xl font-bold">Domizo</div>
//         <ul className="hidden md:flex space-x-8">
//           <li>Home</li>
//           <li>Products</li>
//           <li>Sales</li>
//           <li>Contact</li>
//         </ul>
//         <div className="flex space-x-4 items-center">
//           <button className="border rounded px-4 py-1">Sign In</button>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <section className="max-w-7xl mx-auto px-5 py-10 grid md:grid-cols-2 gap-8 items-center">
//         <div>
//           <h1 className="text-4xl font-bold">
//             Style your interior with{" "}
//             <span className="text-orange-500">Elegance</span>
//           </h1>
//           <p className="mt-4 text-gray-600">
//             Discover furniture that blends clean lines with cozy elegance...
//           </p>
//           <div className="mt-6 flex space-x-4">
//             <button className="bg-orange-500 text-white px-5 py-2 rounded">
//               Browse Now
//             </button>
//             <button className="border px-5 py-2 rounded">Watch Demo</button>
//           </div>
//         </div>
//         <div>
//           <img
//             src="/sofa.png"
//             alt="Sofa"
//             className="w-full rounded-lg shadow-lg"
//           />
//         </div>
//       </section>

//       {/* Categories */}
//       <section className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-6">
//         <div className="bg-orange-100 p-6 rounded-lg">
//           <h3 className="text-xl font-semibold">Long Sofa</h3>
//           <p>Structure essential highlights</p>
//           <button className="mt-3 text-orange-500">Shop Now</button>
//         </div>
//         <div className="bg-orange-100 p-6 rounded-lg">
//           <h3 className="text-xl font-semibold">Dining Chair</h3>
//           <p>Structure essential highlights</p>
//           <button className="mt-3 text-orange-500">Shop Now</button>
//         </div>
//       </section>

//       {/* Trending Products */}
//       <section className="max-w-7xl mx-auto px-5 py-10">
//         <h2 className="text-2xl font-bold mb-6">Trending Product</h2>
//         <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
//           {trendingProducts.map((p, i) => (
//             <div key={i} className="border p-4 rounded-lg text-center">
//               <img src={p.img} alt={p.name} className="mx-auto mb-4" />
//               <h3 className="font-medium">{p.name}</h3>
//               <p className="text-orange-500">{p.price}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Sale Banner */}
//       <section className="bg-blue-50 text-center py-10">
//         <h2 className="text-2xl font-bold">SALE ENDS IN 1 DAY</h2>
//         <button className="mt-4 bg-black text-white px-6 py-2 rounded">
//           Order Now
//         </button>
//       </section>

//       {/* Blog Section */}
//       <section className="max-w-7xl mx-auto px-5 py-10">
//         <h2 className="text-2xl font-bold mb-6">Our Blogs</h2>
//         <div className="grid md:grid-cols-3 gap-6">
//           {blogs.map((b, i) => (
//             <div key={i} className="border rounded-lg overflow-hidden">
//               <img src="/blog.jpg" alt="Blog" />
//               <div className="p-4">
//                 <h3 className="font-semibold">
//                   Going All-In With Millennial Design
//                 </h3>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-[#4B8B8C] text-white py-10">
//         <div className="max-w-6xl mx-auto px-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
//           {/* Logo & About */}
//           <div>
//             <h2 className="text-lg font-bold">DomizO</h2>
//             <p className="text-sm mt-2">
//               Modern furniture for modern living - designed with comfort crafted
//               care
//             </p>
//             <div className="flex space-x-4 mt-4 text-xl">
//               <a href="#">F</a>
//               <a href="#">I</a>
//               <a href="#">T</a>
//               <a href="#">L</a>
//             </div>
//           </div>
//           {/* Domizo */}
//           <div>
//             <h3 className="font-semibold mb-3">Domizo</h3>
//             <ul className="space-y-2 text-sm">
//               <li>
//                 <a href="#">About</a>
//               </li>
//               <li>
//                 <a href="#">Product</a>
//               </li>
//               <li>
//                 <a href="#">Discover</a>
//               </li>
//               <li>
//                 <a href="#">Contact</a>
//               </li>
//             </ul>
//           </div>
//           {/* Support */}
//           <div>
//             <h3 className="font-semibold mb-3">Support</h3>
//             <ul className="space-y-2 text-sm">
//               <li>
//                 <a href="#">Cart</a>
//               </li>
//               <li>
//                 <a href="#">Login</a>
//               </li>
//               <li>
//                 <a href="#">Condition</a>
//               </li>
//               <li>
//                 <a href="#">Pricey</a>
//               </li>
//             </ul>
//           </div>
//           {/* Categories */}
//           <div>
//             <h3 className="font-semibold mb-3">Categories</h3>
//             <ul className="space-y-2 text-sm">
//               <li>
//                 <a href="#">All Furniture</a>
//               </li>
//               <li>
//                 <a href="#">Furniture</a>
//               </li>
//               <li>
//                 <a href="#">Wallpaper</a>
//               </li>
//               <li>
//                 <a href="#">Addition</a>
//               </li>
//             </ul>
//           </div>
//         </div>
//         <div className="border-t border-white mt-10 pt-4 text-center text-xs">
//           2025 Domizo All Rights Reserved
//         </div>
//       </footer>
//     </div>
//   );
// }

// import React from "react";
// import {
//   FaFacebookF,
//   FaInstagram,
//   FaTwitter,
//   FaLinkedinIn,
// } from "react-icons/fa";

// export default function Footer() {
//   return (
//     <footer className="bg-[#4B8B8C] text-white py-16 ">
//       <div className="max-w-6xl mx-auto px-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
//         {/* بخش لوگو و توضیح */}
//         <div>
//           <h2 className="text-lg font-bold">DomizO</h2>
//           <p className="text-sm mt-2">
//             Modern furniture for modern living - designed with comfort crafted
//             care
//           </p>
//           <div className="flex space-x-4 mt-4 text-xl">
//             <a href="#">
//               <FaFacebookF />
//             </a>
//             <a href="#">
//               <FaInstagram />
//             </a>
//             <a href="#">
//               <FaTwitter />
//             </a>
//             <a href="#">
//               <FaLinkedinIn />
//             </a>
//           </div>
//         </div>

//         {/* بخش Domizo */}
//         <div>
//           <h3 className="font-semibold mb-3">Domizo</h3>
//           <ul className="space-y-2 text-sm">
//             <li>
//               <a href="#">About</a>
//             </li>
//             <li>
//               <a href="#">Product</a>
//             </li>
//             <li>
//               <a href="#">Discover</a>
//             </li>
//             <li>
//               <a href="#">Contact</a>
//             </li>
//           </ul>
//         </div>

//         {/* بخش Support */}
//         <div>
//           <h3 className="font-semibold mb-3">Support</h3>
//           <ul className="space-y-2 text-sm">
//             <li>
//               <a href="#">Cart</a>
//             </li>
//             <li>
//               <a href="#">Login</a>
//             </li>
//             <li>
//               <a href="#">Condition</a>
//             </li>
//             <li>
//               <a href="#">Pricey</a>
//             </li>
//           </ul>
//         </div>

//         {/* بخش Categories */}
//         <div>
//           <h3 className="font-semibold mb-3">Categories</h3>
//           <ul className="space-y-2 text-sm">
//             <li>
//               <a href="#">All Furniture</a>
//             </li>
//             <li>
//               <a href="#">Furniture</a>
//             </li>
//             <li>
//               <a href="#">Wallpaper</a>
//             </li>
//             <li>
//               <a href="#">Addition</a>
//             </li>
//           </ul>
//         </div>
//       </div>

//       {/* کپی‌رایت */}
//       <div className="border-t border-white mt-10 pt-4 text-center text-xs">
//         2025 Domizo All Rights Reserved
//       </div>
//     </footer>
//   );
// }

// import React from "react";

// export default function Categories() {
//   const items = [
//     {
//       title: "Long Sofa",
//       desc: "Structure almost highlights",
//       img: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQU1m4pxE7EE9h7VeA7xNVOrCTCb-k9xbLA8g8cLqTNLh_kzuMp",
//       bg: "bg-pink-50",
//     },
//     {
//       title: "Dining Chair",
//       desc: "Structure almost highlights",
//       img: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRk4dJIwOGxEDWg1HCs84tMq5CoZrFKKLnjUwRR7GUt6o8-Wcef",
//       bg: "bg-blue-50",
//     },
//   ];

//   return (
//     <section className="py-12">
//       <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
//         {items.map((item, index) => (
//           <div
//             key={index}
//             className={`${item.bg} rounded-xl flex flex-col sm:flex-row items-center justify-between p-6`}
//           >
//             {/* Text Section */}
//             <div className="text-center sm:text-left mb-4 sm:mb-0">
//               <h3 className="text-lg font-bold">{item.title}</h3>
//               <p className="text-gray-500">{item.desc}</p>
//               <button className="text-orange-500 font-semibold mt-3 hover:underline">
//                 SHOP NOW
//               </button>
//             </div>

//             {/* Image Section */}
//             <div className="flex-shrink-0">
//               <img
//                 src={item.img}
//                 alt={item.title}
//                 className="w-40 sm:w-48 md:w-56"
//               />
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// // }

// import React from "react";
// import { FaPlay } from "react-icons/fa";

// export default function Hero() {
//   return (
//     <section className="bg-white py-16">
//       <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
//         {/* Left Side */}
//         <div>
//           <h1 className="text-4xl md:text-5xl font-bold leading-snug">
//             Style your interior with <br />
//             <span className="text-orange-500">Elegance</span>
//           </h1>
//           <p className="text-gray-500 mt-5 text-lg leading-relaxed">
//             Discover furniture that blends clean lines with cozy elegance – made
//             to make space feel stylish and uniquely yours
//           </p>

//           {/* Buttons */}
//           <div className="flex items-center mt-8 space-x-5">
//             <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-semibold">
//               Browse Now
//             </button>

//             <button className="flex items-center space-x-2 text-gray-800 hover:text-orange-500">
//               <span className="w-10 h-10 border-2 border-orange-500 rounded-full flex items-center justify-center">
//                 <FaPlay className="text-orange-500" />
//               </span>
//               <span>watch Demo</span>
//             </button>
//           </div>

//           {/* Avatars + Text */}
//           <div className="flex items-center mt-8 space-x-4">
//             <div className="flex -space-x-3">
//               <img
//                 className="w-10 h-10 rounded-full border-2 border-white"
//                 src="https://randomuser.me/api/portraits/men/32.jpg"
//                 alt="user"
//               />
//               <img
//                 className="w-10 h-10 rounded-full border-2 border-white"
//                 src="https://randomuser.me/api/portraits/men/33.jpg"
//                 alt="user"
//               />
//               <img
//                 className="w-10 h-10 rounded-full border-2 border-white"
//                 src="https://randomuser.me/api/portraits/men/34.jpg"
//                 alt="user"
//               />
//               <img
//                 className="w-10 h-10 rounded-full border-2 border-white"
//                 src="https://randomuser.me/api/portraits/men/35.jpg"
//                 alt="user"
//               />
//             </div>
//             <p className="text-gray-500 text-sm">
//               Used by 30,000 people globally
//             </p>
//           </div>
//         </div>

//         {/* Right Side */}
//         <div className="relative flex justify-center md:justify-end">
//           <img
//             src="https://sc04.alicdn.com/kf/H40277013a33e41f1bcce26e7dd813a6d2.jpg"
//             alt="sofa"
//             className="w-[350px] md:w-[450px] relative z-10"
//           />

//           {/* Card */}
//           <div className="absolute bottom-5 right-5 bg-white shadow-lg rounded-xl p-4 w-48 z-20">
//             <div className="flex justify-between items-center mb-2">
//               <h4 className="font-semibold">Sofa</h4>
//               <span className="font-semibold text-gray-800">$75.00</span>
//             </div>
//             <p className="text-sm text-gray-500 mb-3">Italy Style</p>

//             {/* Colors */}
//             <div>
//               <p className="text-xs text-gray-500 mb-1">Color</p>
//               <div className="flex space-x-2">
//                 <span className="w-5 h-5 rounded-full border-2 border-green-500 bg-green-500"></span>
//                 <span className="w-5 h-5 rounded-full border-2 border-orange-400 bg-orange-400"></span>
//               </div>
//             </div>
//           </div>

//           {/* Decorative Stars */}
//           {/* <span className="absolute top-10 right-10 text-orange-400 text-3xl">
//             ✦
//           </span>
//           <span className="absolute top-0 left-16 text-orange-400 text-3xl">
//             ✦
//           </span> */}
//         </div>
//       </div>
//     </section>
//   );
// // }

// import React from "react";

// const products = [
//   {
//     name: "Circular Coffee Table",
//     price: "$380",
//     image:
//       "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRk4dJIwOGxEDWg1HCs84tMq5CoZrFKKLnjUwRR7GUt6o8-Wcef", // مسیر تصویر را تغییر دهید
//   },
//   {
//     name: "Reading Chair",
//     price: "$380",
//     image:
//       "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRGhA67Q5RYSEv2b0s1wyqdrfawlfSehDciLihD-IBRBjjVB1YJ",
//   },
//   {
//     name: "Circular Coffee Table",
//     price: "$380",
//     image:
//       "data:image/jpeg;base64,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",
//   },
//   {
//     name: "Afterroom Coat Hanger",
//     price: "$380",
//     image:
//       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRznFXj7-1vWoKiFKrW6F1J71UhOGQO4Kt_vjEbRVQ8U14X3jlx",
//   },
// ];

// const TrendingProducts = () => {
//   return (
//     <section className="px-4 py-10 md:px-10 lg:px-20">
//       <h2 className="text-2xl md:text-3xl font-semibold mb-4">
//         Trending Product
//       </h2>
//       <p className="text-gray-600 mb-8 max-w-xl">
//         There are our most-loved furniture places—trending for their sleek
//         design comfort and perfect fit for modern interiors.
//       </p>
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         {products.map((product, index) => (
//           <div
//             key={index}
//             className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition duration-300"
//           >
//             <img
//               src={product.image}
//               alt={product.name}
//               className="w-full h-48 object-cover"
//             />
//             <div className="p-4">
//               <h3 className="text-lg font-medium">{product.name}</h3>
//               <div className="flex items-center mt-2">
//                 <span className="text-yellow-400 text-sm">★★★★★</span>
//               </div>
//               <div className="flex justify-between items-center mt-4">
//                 <span className="text-lg font-semibold">{product.price}</span>
//                 <button className="bg-black text-white px-3 py-1 rounded-full hover:bg-gray-800 transition">
//                   +
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default TrendingProducts;

// import React, { useState } from "react";

// const categories = ["All", "Furniture", "Wallpaper", "Additional"];

// const products = [
//   {
//     name: "Slim Dining Chair",
//     price: "$240",
//     image:
//       "https://demosites.royal-elementor-addons.com/furniture-shop-v1/wp-content/uploads/sites/51/2022/07/Fur-12.jpg",
//   },
//   {
//     name: "Slim Dining Chair",
//     price: "$240",
//     image:
//       "https://demosites.royal-elementor-addons.com/furniture-shop-v1/wp-content/uploads/sites/51/2022/07/Fur-12.jpg",
//   },
//   {
//     name: "Slim Dining Chair",
//     price: "$240",
//     image:
//       "https://demosites.royal-elementor-addons.com/furniture-shop-v1/wp-content/uploads/sites/51/2022/07/Fur-12.jpg",
//   },
//   {
//     name: "Slim Dining Chair",
//     price: "$240",
//     image:
//       "https://demosites.royal-elementor-addons.com/furniture-shop-v1/wp-content/uploads/sites/51/2022/07/Fur-12.jpg",
//   },
//   {
//     name: "Slim Dining Chair",
//     price: "$240",
//     image:
//       "https://demosites.royal-elementor-addons.com/furniture-shop-v1/wp-content/uploads/sites/51/2022/07/Fur-12.jpg",
//   },
//   {
//     name: "Slim Dining Chair",
//     price: "$240",
//     image:
//       "https://demosites.royal-elementor-addons.com/furniture-shop-v1/wp-content/uploads/sites/51/2022/07/Fur-12.jpg",
//   },
// ];

// const ProductListing = () => {
//   const [activeCategory, setActiveCategory] = useState("All");

//   return (
//     <section className="px-4 py-10 md:px-10 lg:px-20">
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
//         <h2 className="text-2xl font-semibold mb-4 md:mb-0">PRODUCTS</h2>
//         <div className="flex gap-4 flex-wrap">
//           {categories.map((cat) => (
//             <button
//               key={cat}
//               onClick={() => setActiveCategory(cat)}
//               className={`px-4 py-2 rounded-full text-sm font-medium ${
//                 activeCategory === cat
//                   ? "bg-black text-white"
//                   : "bg-gray-200 text-gray-700 hover:bg-gray-300"
//               }`}
//             >
//               {cat}
//             </button>
//           ))}
//         </div>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {/* Lamp image on the left */}
//         <div className="col-span-1 lg:col-span-1">
//           <img
//             src="https://augustcraftmonth.org/wp-content/uploads/2024/07/IMG_0782.jpeg"
//             alt="Lamp"
//             className="w-full h-full object-cover rounded-lg shadow-md"
//           />
//         </div>

//         {/* Product cards */}
//         <div className="col-span-1 lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
//           {products.map((product, index) => (
//             <div
//               key={index}
//               className="bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition"
//             >
//               <img
//                 src={product.image}
//                 alt={product.name}
//                 className="w-full h-48 object-cover"
//               />
//               <div className="p-4">
//                 <h3 className="text-lg font-medium">{product.name}</h3>
//                 <p className="text-gray-600 mt-2">{product.price}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ProductListing;

// import React from "react";

// const SofaAd = () => {
//   return (
//     <section className="bg-blue-100 px-6 py-12 md:px-16 lg:px-24 flex flex-col-reverse md:flex-row items-center justify-between gap-8 rounded-lg">
//       {/* Text Section */}
//       <div className="flex-1 text-center md:text-left">
//         <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
//           Word Best Sofa
//         </h2>
//         <p className="text-xl text-red-600 font-semibold mb-6">
//           SALE ENDS IN 1 DAY
//         </p>
//         <button className="bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition">
//           Order Now
//         </button>
//       </div>

//       {/* Image Section */}
//       <div className="flex-1">
//         <div className="relative">
//           <img
//             src="https://i.pinimg.com/236x/98/b8/f3/98b8f33ae76dbcf8aff6f895f334b000.jpg" // مسیر تصویر را تغییر دهید
//             alt="Yellow Sofa"
//             className="w-full h-auto object-contain"
//           />
//           {/* Decorative Elements */}
//           {/* <div className="absolute top-4 left-4 text-yellow-400 text-2xl">
//             ★
//           </div>
//           <div className="absolute bottom-4 right-4 text-yellow-400 text-2xl">
//             ★
//           </div> */}
//           {/* <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-blue-300 text-4xl rotate-12">
//             ~
//           </div> */}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default SofaAd;

import React from "react";

const blogs = [
  {
    title: "Going All-In With Millennial Design",
    author: "Admin",
    date: "July 08, 2025",
    image: "https://m.media-amazon.com/images/I/71Yy6qgsiZL.jpg", // مسیر تصویر را تغییر دهید
  },
  {
    title: "Going All-In With Millennial Design",
    author: "Admin",
    date: "July 08, 2025",
    image: "https://m.media-amazon.com/images/I/71Yy6qgsiZL.jpg",
  },
  {
    title: "Going All-In With Millennial Design",
    author: "Admin",
    date: "July 08, 2025",
    image: "https://m.media-amazon.com/images/I/71Yy6qgsiZL.jpg",
  },
];

const BlogSection = () => {
  return (
    <section className="px-6 py-12 md:px-16 lg:px-24">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold mb-2">Our Blogs</h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Find A Bright Ideal To Suit Your Taste With Our Great Selection
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition duration-300"
          >
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <div className="text-sm text-gray-500 mb-2">
                By <span className="font-medium">{blog.author}</span> |{" "}
                {blog.date}
              </div>
              <h3 className="text-lg font-semibold text-gray-800">
                {blog.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BlogSection;
