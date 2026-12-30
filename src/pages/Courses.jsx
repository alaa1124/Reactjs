// import { useState } from "react";
import Stats from "../components/courses/Stats";
import Filter from "../components/courses/Filter";
import Card from "../components/courses/Card";
import courses from "../data/courses";
import "./courses.css";

// Import Custom Hooks
import useDocumentTitle from "../hooks/useDocumentTitle";
import useLocalStorage from "../hooks/useLocalStorage";

import PageTitle from "../components/PageTitle";

function Courses() {
  // const [search, setSearch] = useState("");
  // const [typeFilter, setTypeFilter] = useState("all");
  // const [specialOnly, setSpecialOnly] = useState(false);
  // const [sortOrder, setSortOrder] = useState(() => {
  //   return localStorage.getItem("coursesOrder") ?? "default";
  // });

  const [search, setSearch] = useLocalStorage("coursesSearch", "");
  const [typeFilter, setTypeFilter] = useLocalStorage("coursesType", "all");
  const [specialOnly, setSpecialOnly] = useLocalStorage("coursesSpecial", false);
  const [sortOrder, setSortOrder] = useLocalStorage("coursesOrder", "default");

  const usedTheFilter = search !== "" || typeFilter !== "all" || specialOnly;

  const allFilteredCourses = courses.filter((course) => {
    if (!course.title.toLowerCase().includes(search.toLowerCase()))
      return false;

    if (typeFilter === "free" && course.price !== 0) return false;

    if (typeFilter === "paid" && course.price === 0) return false;

    if (specialOnly && !course.isSpecial) return false;

    return true;
  });

  useDocumentTitle("Courses | Elzero Web School");

  // useEffect(() => {

  //   localStorage.setItem("coursesOrder", sortOrder);

  // }, [sortOrder]);

  if (sortOrder === "lowest") {
    allFilteredCourses.sort((a, b) => {
      return (a.price ?? 0) - (b.price ?? 0);
    })
  }

  if (sortOrder === "highest") {
    allFilteredCourses.sort((a, b) => {
      return (b.price ?? 0) - (a.price ?? 0);
    })
  }

  return (
    <>
      <PageTitle title="Courses" description="Courses Page"/>
      <Stats courses={allFilteredCourses} />
      <Filter
        search={search}
        setSearch={setSearch}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        specialOnly={specialOnly}
        setSpecialOnly={setSpecialOnly}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />

      {usedTheFilter && allFilteredCourses.length !== 0 && (
        <p>
          Showing {allFilteredCourses.length} From {courses.length}
        </p>
      )}

      {allFilteredCourses.length === 0 && (
        <p className="courses-empty">No Courses To Show</p>
      )}

      <div className="courses" id="courses">
        {allFilteredCourses.map((course) => {
          return <Card key={course.id} {...course} />;
        })}
      </div>
    </>
  );
}
export default Courses;
