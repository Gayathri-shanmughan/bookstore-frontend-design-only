// import React from 'react'
// import AdminHeader from '../components/AdminHeader'
// import AdminSideBar from '../components/AdminSideBar'
// import { Button, Card } from "flowbite-react";
// import { TabItem, Tabs } from "flowbite-react";
// import { HiAdjustments, HiClipboardList, HiUserCircle } from "react-icons/hi";
// import { MdDashboard } from "react-icons/md";

// function AdminBooks() {
//   return (
//     <div>
//       <div>
//         <AdminHeader />
//         <section>
//           <div class="flex  ...">
//             <div class="w-64  ...">
//               <AdminSideBar />
//             </div>
//             <div class="w-2/3 ...">
//               <div>
//                 <h1 className='text-center text-2xl my-5'> All books</h1>
//                 <div className="ps-10">
//                   <Tabs aria-label="Full width tabs" variant="fullWidth">
//                     <TabItem active title="BookList" icon={HiUserCircle}>

//                       <div class="flex flex-wrap ">
//                         <div class="basis-2xs">
//                           <Card
//                             className="w-50 m-5 !bg-amber-50"     >
//                             <img src="https://cdn.fcglcdn.com/brainbees/images/products/583x720/8801697a.webp" width={'150px'} alt="" />
//                             <h5 className=" font-bold tracking-tight text-gray-900">
//                               The Lost World Illustrated Abridged Classics - English
//                               236 MRP: 295 20% OFF
//                             </h5>

//                           </Card>
//                         </div>
//                         <div class="basis-2xs">
//                           <Card
//                             className="w-50 m-5 !bg-amber-50"     >
//                             <img src="https://cdn.fcglcdn.com/brainbees/images/products/583x720/8801697a.webp" width={'150px'} alt="" />
//                             <h5 className=" font-bold tracking-tight text-gray-900">
//                               The Lost World Illustrated Abridged Classics - English
//                               236 MRP: 295 20% OFF
//                             </h5>

//                           </Card>
//                         </div>
//                         <div class="basis-2xs">
//                           <Card
//                             className="w-50 m-5 !bg-amber-50"     >
//                             <img src="https://cdn.fcglcdn.com/brainbees/images/products/583x720/8801697a.webp" width={'150px'} alt="" />
//                             <h5 className=" font-bold tracking-tight text-gray-900">
//                               The Lost World Illustrated Abridged Classics - English
//                               236 MRP: 295 20% OFF
//                             </h5>

//                           </Card>
//                         </div>
//                         <div class="basis-2xs">
//                           <Card
//                             className="w-50 m-5 !bg-amber-50"     >
//                             <img src="https://cdn.fcglcdn.com/brainbees/images/products/583x720/8801697a.webp" width={'150px'} alt="" />
//                             <h5 className=" font-bold tracking-tight text-gray-900">
//                               The Lost World Illustrated Abridged Classics - English
//                               236 MRP: 295 20% OFF
//                             </h5>

//                           </Card>
//                         </div>
//                         <div class="basis-2xs">
//                           <Card
//                             className="w-50 m-5 !bg-amber-50"     >
//                             <img src="https://cdn.fcglcdn.com/brainbees/images/products/583x720/8801697a.webp" width={'150px'} alt="" />
//                             <h5 className=" font-bold tracking-tight text-gray-900">
//                               The Lost World Illustrated Abridged Classics - English
//                               236 MRP: 295 20% OFF
//                             </h5>

//                           </Card>
//                         </div>
//                       </div>

//                     </TabItem>
//                     <TabItem title="Users" icon={MdDashboard}>
//                       <div class="flex flex-wrap ">
//                         <div class="basis-2xs">
//                           <Card
//                             className="flex justify-evenly w-50 m-5 !bg-amber-50"     >
//                             <div className='basis-4xs'>
//                               <p>ID : 675987090789</p>
//                               <img src="https://cdn.fcglcdn.com/brainbees/images/products/583x720/8801697a.webp" className='rounded-full' width={'50px'} alt="" />

//                             </div>
//                             <div className='basis-4xs'>
//                               <h5 className=" font-bold tracking-tight text-gray-900">
//                                 Manu
//                               </h5>
//                               <h6>manu@gmail.com</h6>
//                             </div>

//                           </Card>

//                         </div>
//                         <div class="basis-2xs">
//                           <Card
//                             className="flex justify-evenly w-50 m-5 !bg-amber-50"     >
//                             <div className='basis-4xs'>
//                               <p>ID : 675987090789</p>
//                               <img src="https://cdn.fcglcdn.com/brainbees/images/products/583x720/8801697a.webp" className='rounded-full' width={'50px'} alt="" />

//                             </div>
//                             <div className='basis-4xs'>
//                               <h5 className=" font-bold tracking-tight text-gray-900">
//                                 Manu
//                               </h5>
//                               <h6>manu@gmail.com</h6>
//                             </div>

//                           </Card>

//                         </div>
//                         <div class="basis-2xs">
//                           <Card
//                             className="flex justify-evenly w-50 m-5 !bg-amber-50"     >
//                             <div className='basis-4xs'>
//                               <p>ID : 675987090789</p>
//                               <img src="https://cdn.fcglcdn.com/brainbees/images/products/583x720/8801697a.webp" className='rounded-full' width={'50px'} alt="" />

//                             </div>
//                             <div className='basis-4xs'>
//                               <h5 className=" font-bold tracking-tight text-gray-900">
//                                 Manu
//                               </h5>
//                               <h6>manu@gmail.com</h6>
//                             </div>

//                           </Card>

//                         </div>
//                         <div class="basis-2xs">
//                           <Card
//                             className="flex justify-evenly w-50 m-5 !bg-amber-50"     >
//                             <div className='basis-4xs'>
//                               <p>ID : 675987090789</p>
//                               <img src="https://cdn.fcglcdn.com/brainbees/images/products/583x720/8801697a.webp" className='rounded-full' width={'50px'} alt="" />

//                             </div>
//                             <div className='basis-4xs'>
//                               <h5 className=" font-bold tracking-tight text-gray-900">
//                                 Manu
//                               </h5>
//                               <h6>manu@gmail.com</h6>
//                             </div>

//                           </Card>

//                         </div>
//                       </div>
//                     </TabItem>
//                   </Tabs>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>
//       </div>
//     </div>
//   )
// }

// export default AdminBooks

import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'
import { Card } from "flowbite-react";
import { Tabs, TabItem } from "flowbite-react";
import { MdDashboard } from "react-icons/md";
import { HiUserCircle } from "react-icons/hi";
import { Link } from 'react-router-dom';
import { getAllBooksAPI, GetUseradminAPI } from '../../services/allAPIs';
import { FaUserCircle } from "react-icons/fa";

function AdminBooks() {

  const [token, setToken] = useState('');
  const [allBooks, setAllBooks] = useState([]);
  const [allUsers, setAllUsers] = useState([]);

  // Load token once
  useEffect(() => {
    const storedToken = sessionStorage.getItem("token");
    setToken(storedToken);
  }, []);

  // Fetch Books
  useEffect(() => {
    if (!token) return;

    const fetchBooks = async () => {
      try {
        const reqHeader = { Authorization: `Bearer ${token}` };
        const result = await getAllBooksAPI(reqHeader);
        setAllBooks(result.data || []);
      } catch (error) {
        console.log("Error fetching books:", error);
      }
    };

    fetchBooks();
  }, [token]);

  // Fetch Users
  useEffect(() => {
    if (!token) return;

    const fetchUsers = async () => {
      try {
        const reqHeader = { Authorization: `Bearer ${token}` };
        const result = await GetUseradminAPI(reqHeader);
        setAllUsers(result.data || []);
      } catch (error) {
        console.log("Error fetching users:", error);
      }
    };

    fetchUsers();
  }, [token]);

  return (
    <div>
      <AdminHeader />

      <section className="flex">
        {/* Sidebar */}
        <div className="w-64 min-h-screen">
          <AdminSideBar />
        </div>

        {/* Main */}
        <div className="flex-1 px-6">
          <h1 className="text-center text-2xl my-5">All Books</h1>

          <Tabs aria-label="Full width tabs" variant="fullWidth">

            {/* BOOK LIST */}
            <TabItem active title="BookList" icon={MdDashboard}>
              <div className="flex flex-wrap justify-start">
                {allBooks.length > 0 ? (
                  allBooks.map((item) => (
                    <Link key={item._id} to={`/viewBook/${item._id}`}>
                      <Card className="max-w-sm py-5 px-5 shadow-2xl border-0 m-5"
                            style={{ height: "450px", backgroundColor: "wheat" }}>
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="h-[300px] w-[300px] object-cover mx-auto"
                        />
                        <h5 className="text-xl font-bold tracking-tight text-gray-900 mt-3">
                          {item.title}
                        </h5>
                        <p className="font-normal text-gray-700 line-clamp-3">
                          {item.abstract}
                        </p>
                      </Card>
                    </Link>
                  ))
                ) : (
                  <p className="text-center w-full mt-10 text-gray-500">
                    No books found
                  </p>
                )}
              </div>
            </TabItem>

            {/* USERS LIST */}
            <TabItem title="Users" icon={HiUserCircle}>
  <div className="flex flex-wrap">
    {allUsers.length > 0 ? (
      allUsers.map((user) => (
        <div key={user._id} className="basis-1/2 p-3">
          <Card className="flex justify-evenly items-center m-5 !bg-amber-50">
            <div>
              <p>{user._id}</p>

              {user.profile ? (
                <img
                  src={user.profile}
                  className="rounded-full"
                  width="50"
                  alt="user"
                />
              ) : (
                <FaUserCircle size={50} className="text-gray-500" />
              )}
            </div>

            <div>
              <h5 className="font-bold tracking-tight text-gray-900">
                {user.username}
              </h5>
              <h6>{user.email}</h6>
            </div>
          </Card>
        </div>
      ))
    ) : (
      <p className="text-center w-full mt-10 text-gray-500">No users found</p>
    )}
  </div>
</TabItem>


          </Tabs>
        </div>
      </section>
    </div>
  );
}

export default AdminBooks;