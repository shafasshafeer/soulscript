import React, { useEffect, useState } from 'react'
import { MdDelete } from "react-icons/md";
import { deleteBlogApi, deleteHistoryApi, readHistoryApi } from '../services/allApis';



function ReadHistory() {


const [historyDetails,setHistoryDetails]= useState([])

const [deleteStatus,setDeleteStatus]=useState(false)



const deleteHistory = async(id)=>{

  const result= await deleteHistoryApi(id)
  // console.log(result);

  if(result.status==200){
    setDeleteStatus(true)
  }
  
}


const getHistory = async ()=>{

const token = JSON.parse(sessionStorage.getItem("token"))

if(token){

 const reqHeader = {

      "Content-Type": "application/json",
       "Authorization": `Bearer ${token}`

  }


  const result = await readHistoryApi(reqHeader)

  setHistoryDetails(result.data)
  


}

}


useEffect(()=>{

  getHistory()
  setDeleteStatus(false)
},[deleteStatus])


// console.log(historyDetails);


  return (
    <>
    
    <div style={{justifyContent:'center', alignItems:'center', textAlign:'center'}} >
      <h1 className='text-warning'>Read History</h1>


{ historyDetails?.length>0 ? <table style={{marginLeft:'300px', marginTop:'50px'}} >

<thead className='bg-warning'>

<tr>
  <th style={{width:'90px'}}>#</th>
  <th style={{width:'280px'}}>Blog Title</th>
  <th style={{width:'150px'}}> Author</th>
  <th style={{width:'150px'}}> Read Time</th>
  <th style={{width:'190px'}}> Action</th>
</tr>

</thead>

{ historyDetails?.map((item,index)=>(


<tbody key={item._id}>
<tr>
 <td>{index+1}</td>
 <td>{item.title}</td>
 <td>{item.authorname}</td>
 <td>{new Date(item.createdAt).toLocaleString()}</td>
 <td><button  onClick={()=>deleteHistory(item._id)} className='btn btn-danger'><MdDelete /></button></td>
</tr>

</tbody>


))}


</table> :<p>Nothing to display</p>} 


    </div>
    
    </>
  )
}

export default ReadHistory