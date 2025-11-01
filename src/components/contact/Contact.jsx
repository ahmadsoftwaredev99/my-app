import { useEffect, useState } from "react"
import { userData } from "../constants/userData"
export default function Contact(){

  const [Data , setData] = useState([])
  // For input 
  const [names , setUserName] = useState('')
  const [email , setUserEmail] = useState('')
  const [rollno , setUserRoll] = useState('')
  const [course , setUserCourse] = useState('')
  const [id , setID] = useState(null)
  const [isUpdate, setIsUpdate] = useState(false)
  useEffect(()=>{
    setData(userData)
  },[])

  const clearData=()=>{
    setUserName('')
    setUserEmail('')
    setUserRoll('')
    setUserCourse('')
    setIsUpdate(false)
  }

   const saveData = () => {
    const index = Data.map((item) => item.id).indexOf(id);
    const updated = [...Data];
    updated[index].names = names;
    updated[index].email = email;
    updated[index].rollno = rollno;
    updated[index].course = course;
    setData(updated);
    clearData();
  };


  const updateRow = (id) =>{
    let updatedata = Data.filter(items=> items.id === id)
    if (updatedata.length >0){
      setID(id)
      setIsUpdate(true)
      setUserName(updatedata[0].names);
      setUserEmail(updatedata[0].email);
      setUserRoll(updatedata[0].rollno);
      setUserCourse(updatedata[0].course);
    }
    }
  const deleteRow = (id)=>{
    if(id>0){
      if(window.confirm('Are You Sure To Delete This ?')){
        const deleteData = Data.filter(items=> items.id !== id)
        setData(deleteData)
      }
    }
  }

  const addData =(e)=>{
    e.preventDefault()
    let newContact ={id:4,names:names,email:email,rollno:rollno,course:course} 
    setData([...Data,newContact])
    clearData()
  }
  return (
   <>
   <header className="hero">
    <h1>Student Record Management System</h1>
  </header>
  <main className="container">
    <section className="form-section">
      <h2>Add New Student</h2>
      <input type="text" placeholder="Enter student name" onChange={(e)=>setUserName(e.target.value)} value={names}/>
      <input type="email" placeholder="Enter student email" onChange={(e)=>setUserEmail(e.target.value)} value={email} />
      <input type="number" placeholder="Enter roll number" onChange={(e)=>setUserRoll(e.target.value)} value={rollno} />
      <input type="text" placeholder="Enter course" onChange={(e)=>setUserCourse(e.target.value)} value={course} />
      {!isUpdate ? 
      <button type='submit' className="add-btn mt-2"onClick={(e)=>addData(e)}>Add Student</button>
      :<button type='submit' className="add-btn" onClick={saveData}>Update</button>
      }
      <button type='reset' className="add-btn mt-2" onClick={clearData}>Clear</button>
    </section>
    <section className="table-section">
      <h2>Student Records</h2>
      <table className="table">
  <thead>
    <tr>
      <th>#</th>
      <th>Name</th>
      <th>Email</th>
      <th>RollNo</th>
      <th>Course</th>
      <th>Action</th>
    </tr>
  </thead>
  <tbody>
    {Data.map((items,index)=>(
      <tr key={index}>
      <th>{index+1}</th>
      <td>{items.names}</td>
      <td>{items.email}</td>
      <td>{items.rollno}</td>
      <td>{items.course}</td>
      <td className="d-flex gap-3 justify-content-center">
      <button className='btn btn-info w-50' onClick={()=>deleteRow(items.id)}><i className="fa-solid fa-trash"></i></button>
      <button className='btn btn-primary w-50' onClick={()=>updateRow(items.id)}><i className="fa-solid fa-pen-to-square"></i></button>
      </td>
    </tr>))}
  </tbody>
</table>
</section>
</main></>
)
}