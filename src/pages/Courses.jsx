import {  useState } from "react";
import Card from "../components/Card";
import courses from "../data/courses"
import Stats from "../components/Stats";
import Filter from "../components/Filter";
import "./courses.css";
//Import Custom Hooks
import useDocumentTitle from "../hooks/UseDocumentTitle";
import useLocalStorage from "../hooks/useLocalStorage";

function Courses() {
  // const [search, setSearch] = useState("");



  const [specialOnly, setSpecialOnly] = useState(false);

  // const [sortOrder, setSortOrder] = useState(()=>{
  //   return localStorage.getItem("coursesOrder") ?? "highest";
  // });

  const [sortOrder, setSortOrder] = useLocalStorage("coursesOrder","default")
  const [typeFilter, setTypeFilter] = useLocalStorage("coursesCategory","all")
  const [search, setSearch] = useLocalStorage("coursesSearch","")

  const usedTheFilter = search !== "" || typeFilter !== "all" ||specialOnly;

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

  useDocumentTitle("Courses | Elzero Web School");

  if(sortOrder === "lowest"){
    allFilteredCourses.sort((a,b)=> {
      return (a.price ?? 0) - (b.price ?? 0);
    })
  }
  if(sortOrder === "highest"){
    allFilteredCourses.sort((a,b)=> {
      return (b.price ?? 0) - (a.price ?? 0);
    })
  }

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
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
        />

        {usedTheFilter && allFilteredCourses !== 0 && <p>Showing {allFilteredCourses.length} from {courses.length}</p>}
        {allFilteredCourses === 0 && <p className="courses-empty">No Courses To Show</p>}
        <div className="courses" id="courses">
          {allFilteredCourses.map((course) => {
            return <Card key={course.id} {...course} />;
          })}
        </div>
    </>
  );
}

export default Courses;