//Import Custom Hooks
import useDocumentTitle from "../hooks/UseDocumentTitle";

// import { useContext } from "react";
// import AuthContext from "../context/AuthContext";
function About({title}) {
  // const {loggedUser} = useContext(AuthContext);
  useDocumentTitle(`${title} | Elzero Web Document`);
  return <h2>About Page</h2>;
}

export default About;
