//Import Custom Hooks
// import useDocumentTitle from "../hooks/UseDocumentTitle";
import PageTitle from "../components/PageTitle";
// import { useContext } from "react";
// import AuthContext from "../context/AuthContext";
function About() {
  // const {loggedUser} = useContext(AuthContext);
  // useDocumentTitle(`${title} | Elzero Web Document`);
  return <PageTitle title="About" description="About Page"/>;
}

export default About;
