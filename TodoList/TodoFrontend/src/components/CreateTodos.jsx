import axios from 'axios'
import React, { useState } from 'react'

const CreateTodos = () => {

  const [task, setTask] = useState()
  const handleAdd = () =>{
    axios.post('http://localhost:3000/add' , {task })
    .then(result => {
      location.reload()
    })
    .catch(err => console.log(err))
  };


  return (
    <div className='flex gap-3'>
      <input type="text" name="" id='' onChange={(e) => setTask(e.target.value) } className='border rounded py-1 px-4' />
      <button onClick={handleAdd} className='py-1 px-5 border rounded-3xl hover:bg-black/50 hover:text-white hover:border-none' type='submit'>Add</button>
    </div>
  )
}

export default CreateTodos
