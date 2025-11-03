import React, { useEffect, useState } from 'react'
import CreateTodos from './CreateTodos'
import axios from 'axios'
import { MdOutlineCheckBoxOutlineBlank, MdOutlineCheckBox, MdDelete } from "react-icons/md";

const Home = () => {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/get')
      .then(result => setTodos(result.data))
      .catch(err => console.log(err));
  }, []);

  const handleEdit = (id) => {
    axios.put(`http://localhost:3000/update/${id}`)
      .then(result => {
        console.log("Updated:", result.data);
        setTodos(prev =>
          prev.map(todo =>
            todo._id === id ? { ...todo, done: !todo.done } : todo
          )
        );
      })
      .catch(err => console.log(err));
  };

  const handleDelete = (id) => {
    axios.delete(`http://localhost:3000/delete/${id}`)
      .then(result => {
        console.log("Deleted:", result.data);

        // ❌ remove location.reload()
        // ✅ update state directly
        setTodos(prev => prev.filter(todo => todo._id !== id));
      })
      .catch(err => console.log(err));
  };

  return (
    <div className='flex items-center w-full h-screen border bg-slate-400'>
      <div className='mx-auto text-center border px-28 py-10 bg-white rounded-xl shadow'>
        <h1 className="text-3xl font-bold mb-5">My Todos List</h1>

        <CreateTodos />

        {todos.length === 0 ? (
          <h2 className='text-red-500 mt-5'>
            No records found. Please add some tasks!
          </h2>
        ) : (
          todos.map(todo => (
            <div
              key={todo._id}
              className='flex items-center justify-between gap-3 mt-3 cursor-pointer'
            >
              {/* Checkbox click toggles done */}
              <div onClick={() => handleEdit(todo._id)}>
                {todo.done
                  ? <MdOutlineCheckBox />
                  : <MdOutlineCheckBoxOutlineBlank />}
              </div>

              <p className={todo.done ? "line-through text-gray-500" : ""}>
                {todo.task}
              </p>

              {/* Delete todo */}
              <div onClick={() => handleDelete(todo._id)}>
                <MdDelete />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Home;
