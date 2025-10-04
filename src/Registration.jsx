import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';







const Registration =()=>{

  const[formData,setformData]=useState({
    fname:'',
    lname:'',
    email:'',
    phone:'',  })

  const [savedData,setsavedData]=useState([])

  const handlechange=(e)=>{
    const name=e.target.name;
    const value=e.target.value;
    setformData(
      {...formData,[name]:value}
    )
    
  }


  const handlesubmit=()=>{
   if(isEditing){
    const trmpArray=savedData.map((data,index)=>{
      return index===Editindex?formData:data;
    })
    setsavedData(trmpArray)

   }
   else{
    setsavedData([...savedData, formData]);
    console.log(formData);
   }
   setformData({
     fname: "",
     lname: "",
     email: "",
     phone: "",
   });
   setisEditing(false);
   setEditindex();

  }


  const handledelete=(index)=>{
  const tempArray =[...savedData];
  tempArray.splice(index,1);
  setsavedData(tempArray)
  }


  const[Editindex,setEditindex]=useState()
  const[isEditing,setisEditing]=useState(false)

  const handleEdit=(index)=>{
    setEditindex(index)
    setisEditing(true)
    setformData(savedData[index])
  }
 
    return (
      <>
        <div>
          <div className="row ">
            <div className="col-lg-6 col-md-12">
              <label htmlFor="fname">fname</label>
              <input
                type="text"
                name="fname"
                onChange={handlechange}
                value={formData.fname}
                className="form-control"
              />
              <label htmlFor="lname">lname</label>
              <input
                type="text"
                name="lname"
                onChange={handlechange}
                value={formData.lname}
                className="form-control"
              />
              <label htmlFor="email">email</label>
              <input
                type="text"
                name="email"
                onChange={handlechange}
                value={formData.email}
                className="form-control"
              />
              <label htmlFor="phone">phone.no</label>
              <input
                type="text"
                name="phone"
                onChange={handlechange}
                value={formData.phone}
                className="form-control"
              />

              <button onClick={handlesubmit} className="btn btn-primary mt-3">
                submit
              </button>
            </div>

            <div className="col-lg-6 col-md-12">
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col">s.no</th>
                    <th scope="col">First</th>
                    <th scope="col">Last</th>
                    <th scope="col">Email</th>
                    <th scope="col">Phone.no</th>
                  </tr>
                </thead>
                <tbody>
                  {savedData.map((data, index) => {
                    return (
                      <tr>
                        <th>{index + 1}</th>
                        <td>{data.fname}</td>
                        <td>{data.lname}</td>
                        <td>{data.email}</td>
                        <td>{data.phone}</td>
                        <td>
                          <button
                            className="btn btn-primary"
                            onClick={() => {
                              handleEdit(index);
                            }}
                          >
                            Edit
                          </button>
                        </td>
                        <td>
                          <button
                            className="btn btn-danger"
                            onClick={() => {
                              handledelete(index);
                            }}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </>
    );
}

export default Registration;