import React from "react";
function Cards() {
  // const handleSubmint = () => {
  //   console.log("submitted");

  const userInputRef = useRef(null);
  const passwordInputRef = useRef();
  const data = { name: "", password: 0 };
  const handleSubmit = (event) => {
    event.preventDefault();
    data.name = userInputRef.current.value;
    data.password = passwordInputRef.current.value;
    console.log(data);
  };
}

return (
  <div>
    <form onSubmit={handleSubmit}>
      <input ref={userInputRef} type="text" placeholder="Enter UserName" />
      <button type="submit"></button>
    </form>
  </div>
);

export default Cards;
