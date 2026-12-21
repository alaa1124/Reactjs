import {  useState } from "react";
import Card from "../components/Card";
import courses from "../data/courses"
import Stats from "../components/Stats";
import Filter from "../components/Filter";
import "./courses.css";

function Courses() {
  const [search, setSearch] = useState("");

  const [typeFilter, setTypeFilter] = useState("all");

  const [specialOnly, setSpecialOnly] = useState(false);

  // useEffect(()=>{
  //   document.title = search === "" ? "Courses" : `searching for ${search}`;
  // },[search])

  const allFilteredCourses = courses.filter((course) => {
    if (!course.title.toLowerCase().includes(search.toLowerCase()))
      return false;

    if (typeFilter === "free" && course.price !== 0) return false;

    if (typeFilter === "paid" && course.price === 0) return false;

    if (specialOnly && !course.isSpecial) return false;

    return true;
  });

  return (
    <>
        <Stats courses={allFilteredCourses} />
        <Filter
          search={search}
          setSearch={setSearch}
          typeFilter={typeFilter}
          setTypeFilter={setTypeFilter}
          specialOnly={specialOnly}
          setSpecialOnly={setSpecialOnly}
        />

        <div className="courses" id="courses">
          {allFilteredCourses.map((course) => {
            return <Card key={course.id} {...course} />;
          })}
        </div>
    </>
  );
}

export default Courses;