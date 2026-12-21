import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";

function MasterLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet></Outlet>
      </main>
      <Footer />
    </>
  );
}

export default MasterLayout;
