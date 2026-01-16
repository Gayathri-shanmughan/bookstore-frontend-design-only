// import React from 'react'
// import Header from '../components/Header'
// import BookStoreFooter from '../../components/BookStoreFooter'
// import { Button } from 'flowbite-react'
// import { Card } from "flowbite-react";
// import { Link } from 'react-router-dom';
// import { useEffect, useState } from 'react';

// function AllBooks() {
//   // to get token
//   const [token,setToken]=useState('')
// useEffect(()=>{
  
//   setToken(sessionStorage.getItem("token"))
// },[token])
//   return (
//     <div>
//    <Header/>

//    {!token?(
//       <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-red-100">
//   <div className="bg-white p-10 rounded-3xl shadow-xl max-w-md w-full text-center">
//     <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-red-100">
//       <span className="text-3xl">🔒</span>
//     </div>

//     <h1 className="text-3xl font-extrabold text-red-600 mb-3">
//       Login Required
//     </h1>

//     <p className="text-gray-600 mb-6">
//       You need to be logged in to access our book collections.
//     </p>

//     <a
//       href="./login"
//       className="inline-block px-6 py-3 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 transition"
//     >
//       Go to Login
//     </a>
//   </div>
// </div>

//    ):
//    (
//       <div>
//         <h1 className='text-center mt-20 mb-5 text-4xl'>Collections</h1>
//    <section className='flex justify-center items-center'>
            
//             <input type="text" placeholder='Search'  /> <Button className='!bg-amber-950'>Search</Button>
//    </section>
//    <section className='p-20'>
//             <div class="flex ...">
  
//   <div class="w-64 flex-none ...">
//       <h1>Filters</h1>
//       <div className='my-3'>
//         <input type="radio" name="" id="" />
//         <label htmlFor=""> Literary Fiction</label>
//       </div>
//       <div className='my-3'>
//         <input type="radio" name="" id="" />
//         <label htmlFor=""> Philosophy</label>
//       </div>
//       <div className='my-3'>
//         <input type="radio" name="" id="" />
//         <label htmlFor="">Thriller</label>
//       </div>
//       <div className='my-3'>
//         <input type="radio" name="" id="" />
//         <label htmlFor=""> Romance</label>
//       </div>
//       <div className='my-3'>
//         <input type="radio" name="" id="" />
//         <label htmlFor=""> Horror</label>
//       </div>
//       <div className='my-3'>
//         <input type="radio" name="" id="" />
//         <label htmlFor=""> Auto/Biography</label>
//       </div>
//       <div className='my-3'>
//         <input type="radio" name="" id="" />
//         <label htmlFor=""> Self-Help</label>
//       </div>
//       <div className='my-3'>
//         <input type="radio" name="" id="" />
//         <label htmlFor=""> Politics</label>
//       </div>

     
//  <div className='my-3'>
//         <input type="radio" name="" id="" />
//         <label htmlFor=""> No-filter</label>
//       </div>
//   </div>

//   <div class="flex-1 ...">
//       <div className='flex flex-wrap justify-evenly items-center'>
//        <Link to={'/viewBook/56879'}>
//            <Card
//       className="max-w-sm py-20 px-10 shadow-2xl border-0 m-10"
//       imgAlt="Meaningful alt text for an image that is not purely decorative"
//       style={{
//         height:'450px',
//         backgroundColor:'wheat'
//       }}  
//     >
//       <img src="https://openclipart.org/image/2400px/svg_to_png/219894/antiFlash-icons-book.png" style={{height:'300px',width:'300px'}}  alt="" />
//       <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
//         Noteworthy technology acquisitions 2021
//       </h5>
//       <p className="font-normal text-gray-700 dark:text-gray-400">
//         Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.
//       </p>
//     </Card>
//        </Link>
//           <Card
//       className="max-w-sm py-20 px-10 shadow-2xl border-0 m-10"
//       imgAlt="Meaningful alt text for an image that is not purely decorative"
//       style={{
//         height:'450px',
//         backgroundColor:'wheat'
//       }}  
//     >
//       <img src="https://openclipart.org/image/2400px/svg_to_png/219894/antiFlash-icons-book.png" style={{height:'300px',width:'300px'}}  alt="" />
//       <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
//         Noteworthy technology acquisitions 2021
//       </h5>
//       <p className="font-normal text-gray-700 dark:text-gray-400">
//         Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.
//       </p>
//     </Card>
//           <Card
//       className="max-w-sm py-20 px-10 shadow-2xl border-0 m-10"
//       imgAlt="Meaningful alt text for an image that is not purely decorative"
//       style={{
//         height:'450px',
//         backgroundColor:'wheat'
//       }}  
//     >
//       <img src="https://openclipart.org/image/2400px/svg_to_png/219894/antiFlash-icons-book.png" style={{height:'300px',width:'300px'}}  alt="" />
//       <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
//         Noteworthy technology acquisitions 2021
//       </h5>
//       <p className="font-normal text-gray-700 dark:text-gray-400">
//         Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.
//       </p>
//     </Card>
//         <Card
//       className="max-w-sm py-20 px-10 shadow-2xl border-0 m-10"
//       imgAlt="Meaningful alt text for an image that is not purely decorative"
//       style={{
//         height:'450px',
//         backgroundColor:'wheat'
//       }}  
//     >
//       <img src="https://openclipart.org/image/2400px/svg_to_png/219894/antiFlash-icons-book.png" style={{height:'300px',width:'300px'}}  alt="" />
//       <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
//         Noteworthy technology acquisitions 2021
//       </h5>
//       <p className="font-normal text-gray-700 dark:text-gray-400">
//         Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.
//       </p>
//     </Card>
//       </div>

//   </div>
// </div>
//    </section>

//       </div>
//    )}
   
//    <BookStoreFooter/>
//     </div>
//   )
// }

// export default AllBooks

import React, { useContext } from 'react'
import Header from '../components/Header'
import BookStoreFooter from '../../components/BookStoreFooter'
import { Button } from 'flowbite-react'
import { Card } from "flowbite-react";
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getAllBooksAPI } from '../../services/allAPIs';
import { searchContext } from '../../context/SearchContextShare';

function AllBooks() {
  const {searchKey,setSearchKey}=useContext(searchContext)
  console.log(searchKey);
  // to get token
  const [token, setToken] = useState('')
  const [allBooks,setAllBooks]=useState([])
  const [tempData,setTempData]=useState([])
  useEffect(() => {

    setToken(sessionStorage.getItem("token"))
  }, [])
  const reqHeader = {
        Authorization: `Bearer ${token}`
      }
 
  
  
  const getallBooks=async(searchKey)=>{
    try{
      const response= await getAllBooksAPI(searchKey,reqHeader)
      console.log(response);
      setAllBooks(response.data)
      setTempData(response.data)
    }
    catch(err){
      console.log("error"+err);
    }
  }
  console.log(allBooks);
  
  const handleFilter = (value) =>{
    console.log(tempData);
    console.log(value);
    console.log(tempData.filter(item=>(item.category)==value));  
    setAllBooks(tempData.filter(item=>(item.category).toLowerCase().trim()==value.toLowerCase().trim()))
  }
  useEffect(()=>{
    if(token){
      getallBooks(searchKey)
    }
  },[token,searchKey])

  // const[viewBook,setViewBook]=useState([])
  // const viewBooks=async()=>{
  //   try{
  //     const response=await getBooksbyIdAPI()
  //     console.log(response);
  //     setViewBook(response.data)
  //   }catch(err){
  //     console.log("error"+err);
  //   }
  // }
  // useEffect(()=>{
  //   viewBooks()
  // },[])


  
  return (
    <div>
      <Header />

      {!token ? (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-red-100">
          <div className="bg-white p-10 rounded-3xl shadow-xl max-w-md w-full text-center">
            <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-red-100">
              <span className="text-3xl">🔒</span>
            </div>

            <h1 className="text-3xl font-extrabold text-red-600 mb-3">
              Login Required
            </h1>

            <p className="text-gray-600 mb-6">
              You need to be logged in to access our book collections.
            </p>

            <a
              href="./login"
              className="inline-block px-6 py-3 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 transition"
            >
              Go to Login
            </a>
          </div>
        </div>

      ) :
        (
          <div>
            <h1 className='text-center mt-20 mb-5 text-4xl'>Collections</h1>
            <section className='flex justify-center items-center'>

              <input onChange={(e)=>setSearchKey(e.target.value)} type="text" placeholder='Search' /> <Button className='!bg-amber-950'>Search</Button>
            </section>
            <section className='p-20'>
              <div className="flex ...">

                <div className="w-64 flex-none ...">
                  <h1>Filters</h1>
                  <div className='my-3'>
                    <input type="radio" name="fltr" id="" onClick={()=>handleFilter("Literary Fiction")}/>
                    <label htmlFor=""> Literary Fiction</label>
                  </div>
                  <div className='my-3'>
                    <input type="radio" name="fltr" id="" onClick={()=>handleFilter("Philosophy")}/>
                    <label htmlFor=""> Philosophy</label>
                  </div>
                  <div className='my-3'>
                    <input type="radio" name="fltr" id="" onClick={()=>handleFilter("Thriller")}/>
                    <label htmlFor="">Thriller</label>
                  </div>
                  <div className='my-3'>
                    <input type="radio" name="fltr" id="" onClick={()=>handleFilter("Romance")}/>
                    <label htmlFor=""> Romance</label>
                  </div>
                  <div className='my-3'>
                    <input type="radio" name="fltr" id="" onClick={()=>handleFilter("Horror")}/>
                    <label htmlFor=""> Horror</label>
                  </div>
                  <div className='my-3'>
                    <input type="radio" name="fltr" id="" onClick={()=>handleFilter("Auto/Biography")}/>
                    <label htmlFor=""> Auto/Biography</label>
                  </div>
                  <div className='my-3'>
                    <input type="radio" name="fltr" id="" onClick={()=>handleFilter("Self-Help")}/>
                    <label htmlFor=""> Self-Help</label>
                  </div>
                  <div className='my-3'>
                    <input type="radio" name="fltr" id="" onClick={()=>handleFilter("Politics")}/>
                    <label htmlFor=""> Politics</label>
                  </div>


                  <div className='my-3'>
                    <input type="radio" name="fltr" id="" onClick={()=>handleFilter("No-filter")}/>
                    <label htmlFor=""> No-filter</label>
                  </div>
                </div>

                <div className="flex-1 ...">
                  <div className='flex flex-wrap justify-evenly items-center'>
                    {
                      allBooks? allBooks.map(item=>(
                        <Link to={`/viewBook/${item._id}`}>
                      <Card
                        className="max-w-sm py-20 px-10 shadow-2xl border-0 m-10"
                        imgAlt="Meaningful alt text for an image that is not purely decorative"
                        style={{
                          height: '450px',
                          backgroundColor: 'wheat'
                        }}
                      >
                        <img src={item.imageUrl} style={{ height: '300px', width: '300px' }} alt="" />
                        <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                          {item.title}
                        </h5>
                        <p className="font-normal text-gray-700 dark:text-gray-400">
                          {item.abstract}
                        </p>
                      </Card>
                    </Link>
                      )):"api error"
                    }
                    
                  </div>

                </div>
              </div>
            </section>

          </div>
        )}

      <BookStoreFooter />
    </div>
  )
}
export default AllBooks