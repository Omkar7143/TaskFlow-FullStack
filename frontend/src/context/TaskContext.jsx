import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {

  const [tasks, setTasks] = useState([]);

  // FETCH TASKS

  const fetchTasks = async () => {

    try {

      const response = await fetch(
        "http://localhost:8080/api/member/tasks"
      );

      const data = await response.json();

      setTasks(data);

    } catch (error) {

      console.log(error);
    }
  };

  // LOAD ON START

  useEffect(() => {

    fetchTasks();

  }, []);

  return (

    <TaskContext.Provider
      value={{
        tasks,
        setTasks,
        fetchTasks,
      }}
    >

      {children}

    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);