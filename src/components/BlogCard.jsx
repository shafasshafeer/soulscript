import {React,useState} from 'react'
import Card from 'react-bootstrap/Card';
import Modal from 'react-bootstrap/Modal';
import { serverUrl } from '../services/ServerUrl';
import { historyApi } from '../services/allApis';


function BlogCard({blog}) {



  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = async () => {
    
    setShow(true);
  
  const {title,authorname}=blog
//  console.log(title,authorname);
  
const token = JSON.parse(sessionStorage.getItem("token"))

if(token){

  const reqHeader = {

      "Content-Type": "application/json",
       "Authorization": `Bearer ${token}`

  }

  const reqBody = {title,authorname}

  

    const result = await historyApi(reqBody,reqHeader)
    // console.log(result);
    
  

    
 

}



  }


  return (
    <>  <div  className=' mt-5 '>

        <Card onClick={handleShow} style={{ width: '100%' }}>
          <Card.Img height={'250px'} variant="top" src= {`${serverUrl}/uploads/${blog.blogImage}`}/>
          <Card.Body>
            <Card.Title>
              <p style={{ textAlign: 'center' }}>{blog?.title}</p>
            </Card.Title>
            <Card.Text>
            {blog?.category}
            </Card.Text>
          </Card.Body>
        </Card> 


      </div>


      <div>

        <Modal show={show} onHide={handleClose} size='lg'>
          <Modal.Header closeButton>
            <Modal.Title className='text-warning'>{blog?.title}</Modal.Title>
          </Modal.Header>
          <Modal.Body>

            <img src={`${serverUrl}/uploads/${blog.blogImage}`} alt="" width={'100%'} />


            <div className='mt-3'>
              <span className='ms-2'> by</span> <span className='fw-bolder ms-2 '>{blog.authorname} </span>
              <div>published on {new Date(blog?.createdAt).toLocaleDateString()}</div>

              <div className='mt-5'> <p>{blog?.content}</p></div>

            </div>

          </Modal.Body>

        </Modal>






      </div>
</>
  )
}

export default BlogCard