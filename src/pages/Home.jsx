//Import Custom Hooks
import useDocumentTitle from "../hooks/UseDocumentTitle";

function Home({ title }) {
  useDocumentTitle(`${title} | Elzero Web Document`);
  return <h2>Home Page</h2>;
}

export default Home;
