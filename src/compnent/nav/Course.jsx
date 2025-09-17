import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
const Course = ({ course, duration, teacherName }) => {
  return (
    <Container style={{ paddingTop: "23px" }}>
      <Card>
        <Card.Body>
          <div>
            <h1>{course}</h1>
            <h2>{duration}</h2>
            <h2>{teacherName}</h2>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};
export default Course;
0;
