import { useContext, useState } from "react";
import AuthContext from "../context/AuthContext";
function About() {
  const {loggedUser} = useContext(AuthContext);
  return <h2>About Page, {loggedUser.firstName}</h2>;
}

export default About;
