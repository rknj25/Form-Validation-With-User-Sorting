
import React, { useState } from 'react'
import './App.css'

const Form = () => {
    const [form,setForm]=useState({
        name:"",
        email:"",
        employeeID:"",
        joiningDate:""
    })
    const [user,setUser]=useState([]);
    const [error,setError]=useState({});

    const handleChange=(e)=>{
        setForm({...form,[e.target.name]:e.target.value})
    }
    const validation=()=>{
        let newError={};
        if(!/^[A-Za-z ]{4,}$/.test(form.name.trim()))
        {
            newError.name="Minimum 4 characters; only letters and spaces."
        }
        if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
        {
            newError.email="Must be in a valid email format."
        }
        if(!/^\d{6}$/.test(form.employeeID.trim()))
        {
            newError.employeeID="Must contain exactly 6 numeric digits."
        }
        const today=new Date().toISOString().split("T")[0]
        if(!form.joiningDate || form.joiningDate>today)
        {
            newError.joiningDate="Cannot be a future date.";
        }
        setError(newError)
        return Object.keys(newError).length === 0.
    }

// const validation = () => {
//     let newError = {};

//     if (!/^[A-Za-z ]{4,}$/.test(form.name.trim())) {
//         newError.name = "Minimum 4 characters; only letters and spaces.";
//     }

//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
//         newError.email = "Must be in a valid email format.";
//     }

//     if (!/^\d{6}$/.test(form.employeeID.trim())) {
//         newError.employeeID = "Must contain exactly 9 numeric digits.";
//     }

//     const today = new Date().toISOString().split("T")[0];

//     if (!form.joiningDate || form.joiningDate > today) {
//         newError.joiningDate = "Cannot be a future date.";
//     }

//     setError(newError);

//     return Object.keys(newError).length === 0;
// }

    const handleSubmit=(e)=>{
        e.preventDefault();
        if(validation()){
            alert("User Register Successfully")
        setUser([...user,form]);
        setForm({
            name:"",
            email:"",
            employeeID:"",
            joiningDate:""
        })
        }

    }
    const convertedDate=(date)=>{
        const [year,month,day]=date.split("-").map(Number);
        return new Date(year,month-1,day)
    }
    const sortdate=()=>{
        const sd=[...user].sort(
           (a,b)=>convertedDate(a.joiningDate)-convertedDate(b.joiningDate) 
        )
        setUser(sd)
    }
    const sortmost=()=>{
        const sd=[...user].sort(
            (a,b)=>convertedDate(b.joiningDate)-convertedDate(a.joiningDate)
            )
            setUser(sd)
    }
  return (
    <div className="container">

      <div className="form-card">
        <h1>User Registration</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input type="text" name='name' value={form.name} onChange={handleChange} placeholder="Enter your name" />
          </div>
            <p>{error.name}</p>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name='email' value={form.email} onChange={handleChange} placeholder="Enter your email" />
          </div>
            <p>{error.email}</p>
          <div className="form-group">
            <label>Employee ID</label>
            <input type="text" name='employeeID' value={form.employeeID} onChange={handleChange} placeholder="Enter employee ID" />
          </div>
            <p>{error.employeeID}</p>
          <div className="form-group">
            <label>Joining Date</label>
            <input type="date" name='joiningDate' value={form.joiningDate} onChange={handleChange} />
          </div>
            <p>{error.joiningDate}</p>
          <button type="submit" className="register-btn">
            Registration
          </button>
        </form>
      </div>

      <div className="table-card">
        <h2>Registered Users</h2>

        <div className="sort-buttons">
          <button className="sort-btn date-btn" type="button" onClick={sortdate}>
            Sort Date Wise
          </button>

          <button className="sort-btn recent-btn" type="button" onClick={sortmost}>
            Sort Most Recent
          </button>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Employee ID</th>
                <th>Joining Date</th>
              </tr>
            </thead>

            <tbody>
                {user.map((u,index)=>(
                    <tr key={index}>
                        <td>{u.name}</td>
                        <td>{u.email}</td>
                        <td>{u.employeeID}</td>
                        <td>{u.joiningDate}</td>
                    </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  )
}

export default Form
