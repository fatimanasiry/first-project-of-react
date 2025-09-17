import React from "react";

function hero(props) {
  return (
    <div>
      <h1>hello {props.name}</h1>
    </div>
  );
}

export default hero;

// import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";

// function App() {
//   let textstyle = {
//     backgroundColor: "red",
//     color: "red",
//     padding: "12px",
//   };
//   return (
//     <div>
//       <div className="box">
//         <h1>upskill</h1>
//         <p>
//           Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae numquam
//           necessitatibus molestiae tenetur minus error blanditiis, voluptatum
//           nemo iusto quos deserunt commodi, aperiam assumenda neque aspernatur
//           sunt a distinctio saepe.
//         </p>
//       </div>

//       <p style={textstyle}>
//         Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tenetur
//         adipisci neque ratione! Consequatur modi necessitatibus dignissimos
//         quia, magnam inventore commodi harum perspiciatis non est magni laborum,
//         libero incidunt ipsum voluptatem.
//       </p>

//       <p style={{ backgroundColor: "orange", padding: "12PX" }}>
//         Lorem ipsum, dolor sit amet consectetur adipisicing elit. Assumenda ex
//         quibusdam blanditiis nihil perspiciatis officiis. Eveniet dolorum
//         aspernatur sapiente voluptates vel labore magni facere nisi fugiat
//         maiores. Nulla, exercitationem reprehenderit!
//       </p>
//       <P style={textstyle}>
//         Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident cum
//         facere distinctio voluptatum, nisi in a commodi veritatis officia amet
//         dolore obcaecati veniam eum accusantium odit ratione ex ab labore.
//       </P>
//     </div>
//   );
// }

// export default App;

// const courses = [
//   {
//     courseName: "Introduction to Computer Science",
//     teacher: "John Doe",
//     description: "An introductory course on computer science fundamentals.",
//     imageUrl:
//       "https://images.pexels.com/photos/879109/pexels-photo-879109.jpeg?auto=compress&cs=tinysrgb&w=600", // Sample image URL
//     objectID: 1,
//   },
//   {
//     courseName: "Advanced Mathematics",
//     teacher: "Jane Smith",
//     description: "Explore complex mathematical theories and applications.",
//     imageUrl:
//       "https://images.pexels.com/photos/574069/pexels-photo-574069.jpeg?auto=compress&cs=tinysrgb&w=600", // Sample image URL
//     objectID: 2,
//   },
//   {
//     courseName: "World History",
//     teacher: "Alice Johnson",
//     description:
//       "A comprehensive look at world history from the ancient times to the modern era.",
//     imageUrl:
//       "https://images.pexels.com/photos/1181359/pexels-photo-1181359.jpeg?auto=compress&cs=tinysrgb&w=600", // Sample image URL
//     objectID: 3,
//   },
// ];

// import Button from "react-bootstrap/Button";
// import Card from "react-bootstrap/Card";
// function App() {
//   return (
//     <div className="card-container">
//       {courses.map((course) => (
//         <Card key={course.objectID} className="course-card">
//           <Card.Img
//             variant="top"
//             src={course.imageUrl}
//             alt={course.courseName}
//           />
//           <Card.Body>
//             <Card.Title>{course.courseName}</Card.Title>
//             <Card.Subtitle className="mb-2 text-muted">
//               {course.teacher}
//             </Card.Subtitle>
//             <Card.Text>{course.description}</Card.Text>
//             <Button variant="primary">View Course</Button>
//           </Card.Body>
//         </Card>
//       ))}
//     </div>
//   );
// }
// export default App;

// export default function App() {
//   return (
//     <h1 className="text-3xl font-bold underline  text-red-sky">Hello world!</h1>
//   );
// }

// import React from "react";
// import Hero from "./compnent/nav/hero";

// function App() {
//   return (
//     <div>
//       <Hero name="ali"></Hero>
//       <Hero name="sara"></Hero>
//       <Hero name="sana"></Hero>
//       <Hero name="edrise"></Hero>
//     </div>
//   );
// }

// export default App;

// import React from "react";
// import Course from "./compnent/nav/Course";

// function App() {
//   return (
//     // <div>
//     //   <Course course="react" duration="23" teacherName="said" />
//     //   <Course course="JS" duration="23" teacherName="KHAN" />
//     //   <Course course="CSS" duration="21" teacherName="NOOR" />
//     //   <Course course="NEXTJS" duration="23" teacherName="said" />
//     // </div>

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
