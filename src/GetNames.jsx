
// A functional component that accepts props
function Greeting({ name }) {
  return <h1>Hello, {name}! Welcome to React.</h1>;
}

// Example usage of the Greeting component
function GetName() {
  return (
    <>
      <div className="names">
        <Greeting name="Alice" />
        <Greeting name="Bob" />
      </div>
    </>
  );
}
export default GetName;