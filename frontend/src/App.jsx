import { useEffect, useState } from "react";
import { getAllClasses } from "./services/classService";

const App = () => {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const allClasses = await getAllClasses();
        setClasses(allClasses);
      } catch (error) {
        console.error("Error fetching classes:", error);
      }
    };
    fetchClasses();
  }, []);

  console.log(classes);
  return (
    <div>
      {
        classes.map(cls => (
          <div key={cls.code}>{cls.title}</div>
        ))
      }
    </div>
  );
};

export default App;
