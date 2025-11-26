import { useState, useEffect } from 'react'

import Navbar from '../components/Navbar'

import { v4 as uuidv4 } from 'uuid';





function App() {

  const [todo, settodo] = useState(" ")


  const [todos, settodos] = useState([])


  const [showfinished, setshowfinished] = useState(true)

  useEffect(() => {
    let todoString = localStorage.getItem("todos")

    if(todoString){
       let todos = JSON.parse(localStorage.getItem("todos"))
    settodos(todos)
    }
   
  }, [])
  

  const SaveToLs = ()=>{
    localStorage.setItem("todos", JSON.stringify(todos))
  }

   const toggleFinished = (e) =>{
      setshowfinished(!showfinished)
  }


  const handleEdit = (e, id) => {
    let t = todos.filter(item => item.id === id)
    settodo(t[0].todo)

    let newTodos = todos.filter(item=>{
      return item.id!=id
    })
    settodos(newTodos)
    SaveToLs();
  }


  const handleDelete = (e,id) => {


    let newTodos = todos.filter(item=>{
      return item.id!=id
    })
    settodos(newTodos)
    SaveToLs()

  }


  const handleAdd = () => {
    settodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    settodo(" ")
    console.log(todos)
      SaveToLs()

  }

  const handleChange = (e) => {
    settodo(e.target.value)

  }

  const handleCheckbox = (e) =>{
    let id = e.target.name;
    let index = todos.findIndex(item=>{
      return item.id === id;
    })
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    settodos(newTodos)
    SaveToLs()


 

  }


  return (
    <>




      <Navbar />
      <div className="container mx-auto my-5 rounded-xl p-5 bg-violet-300 min-h-[80vh]">

        <div className="addtodo my-5">
          <h2 className='text-lg font-bold'>Add a Todo</h2>
          <input onChange={handleChange} value={todo} className='bg-white w-80 outline-none' type="text" placeholder="Enter Your Todo's" />
          <button  onClick={handleAdd} disabled={todo.length<=3} className='bg-violet-800 mx-5 rounded-md py-1 px-3 text-white hover:cursor-pointer hover:bg-violet-900 hover:font-bold hover:transition-all' >Save</button>
        </div>
        <input onChange={toggleFinished} type="checkbox" checked={showfinished} /> Show Finished
        <h2 className='text-lg font-bold'> Your Todos </h2>
        <div className="todos">

            {todos.length === 0 && <div className='m-5'>No Todos to display</div>}
          {todos.map(item => {




            return (showfinished || !item.isCompleted)&& <div key={item.id} className="todo flex w-1/4 my-3 justify-between items-center">
              <div className='flex gap-5'>
              <input name= {item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} />


              <div className= {item.isCompleted?"line-through":""}>
                {item.todo}
              </div>
              </div>



              <div className="buttons flex h-full">
                <button onClick={(e)=>handleEdit(e, item.id)} className='bg-violet-800 mx-1 rounded-md py-1 px-3 text-white hover:cursor-pointer hover:bg-violet-900 hover:font-bold hover:transition-all'>
                  Edit
                </button>
                <button onClick={(e)=>handleDelete(e, item.id)} className='bg-violet-800 mx-1 rounded-md py-1 px-3 text-white hover:cursor-pointer hover:bg-violet-900 hover:font-bold hover:transition-all'>Delete</button>
              </div>


            </div>
          })}
        </div>
      </div>

    </>
  )
}

export default App
