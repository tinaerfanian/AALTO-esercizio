import React, { useEffect, useState } from "react";
import LeftFilter from "././BodyComponents/Left_Filters_Component";
import RightShow from "./BodyComponents/Right_Show_Component";
import "./../Styles/Body_Component.css";

interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

const BodyComponent: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [search, setSearch] = useState("");
  const [completed, setCompleted] = useState<boolean | null>(null);
  const [userId, setUserId] = useState<number | null>(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((res) => res.json())
      .then((data: Todo[]) => setTodos(data));
  }, []);

  const filteredTodos = todos.filter((todo) => {
    const matchesSearch = search
      ? todo.title.toLowerCase().includes(search.toLowerCase())
      : true;
    const matchesCompleted =
      completed !== null ? todo.completed === completed : true;
    const matchesUser = userId ? todo.userId === userId : true;
    return matchesSearch && matchesCompleted && matchesUser;
  });

  // Reset filtri
  const resetFilters = () => {
    setSearch("");
    setCompleted(null);
    setUserId(null);
  };

  return (
    <div className="Body">
      <LeftFilter
        search={search}
        setSearch={setSearch}
        completed={completed}
        setCompleted={setCompleted}
        userId={userId}
        setUserId={setUserId}
        resetFilters={resetFilters}
      />
      <RightShow todos={filteredTodos} />
    </div>
  );
};

export default BodyComponent;
