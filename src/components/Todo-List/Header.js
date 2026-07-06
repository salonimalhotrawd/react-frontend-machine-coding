import React, { useState } from "react";
import { toast } from "react-toastify";
import "./style.css";
import List from "./List";

const Header = () => {
  const [task, setTask] = useState("");
  const [editId, setEditId] = useState(null);
  const [todoList, setTodoList] = useState([
    {
      id: 1,
      item: "Item 1",
      checked: false,
    },

    {
      id: 2,
      item: "Item 2",
      checked: false,
    },
  ]);

  const handleKeyDown = (e) => {
    if (e.code === "Enter") {
      addTasks();
    }
  };

  const addTasks = () => {
    const trimmedTask = task.trim();

    if (!trimmedTask) {
      toast.error("Empty Task is not allowed ");
      return;
    }

    if (editId) {
      setTodoList((prev) =>
        prev.map((todo) =>
          todo.id === editId ? { ...todo, item: trimmedTask } : todo,
        ),
      );
      setEditId(null);
      setTask("");
      toast.success("Task Updated Successfully");
      return;
    } else {
      const isExist = todoList.some(
        (list) => list.item.trim().toLowerCase() === trimmedTask.toLowerCase(),
      );

      if (isExist) {
        toast.warning("Task already Exist");
        return;
      }

      const newTodo = {
        id: crypto.randomUUID(),
        item: trimmedTask,
        checked: false,
      };

      setTodoList((prevTodos) => [...prevTodos, newTodo]);
      setTask("");
      toast.success("Task Added Successfully");
    }
  };

  const handleCheckbox = (id) => {
    setTodoList((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, checked: !todo.checked } : todo,
      ),
    );
  };

  const handleEdit = (task) => {
    setTask(task.item);
    setEditId(task.id);
  };

  const handleDelete = (id) => {
    setTodoList((prev) => prev.filter((todo) => todo.id !== id));
    toast.success("Task deleted successfully");
  };

  return (
    <div className="header">
      <h1 className="title">📝 Todo List</h1>
      <div className="main-section">
        <input
          className="task-input"
          type="text"
          placeholder="Enter your task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          className="add-btn"
          type="button"
          title="Add Task"
          onClick={() => addTasks()}
        >
          {editId ? "Update" : "Add"}
        </button>
      </div>
      <div className="list-section">
        <h4> List Section</h4>
        {todoList.length === 0 ? (
          <div className="empty-list">
            <h3>📋 No Tasks Yet</h3>
            <p>Add your first task to get started.</p>
          </div>
        ) : (
          todoList?.map((list, index) => (
            <List
              key={index}
              data={list}
              onCheckbox={handleCheckbox}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Header;
