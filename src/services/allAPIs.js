import { serverURL } from "./serverURL";
import commonAPI from "./commonAPI";

// Function to call API endpoints
//1 Register User 
export const registerUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/register`,reqBody,{})
}

//1 login User 
export const loginUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/login`,reqBody,{})
}

// google login user

export const googleLoginUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/google-login`,reqBody,{})
}

// 3 Add book API
export const AddBookAPI = async(reqBody,reqHeader)=>{
    return await commonAPI('POST',`${serverURL}/api/addBook`,reqBody,reqHeader)
}

//4 get all books API
export const getAllBooksAPI = async(searchKey,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getBooks?search=${searchKey}`,{},reqHeader)
}

//5 get home books API
export const getHomeBooksAPI = async()=>{
    return await commonAPI('GET',`${serverURL}/api/getHomeBooks`,{},{})
}

//6 view book API
export const viewBookAPI = async(id,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/viewBook/${id}`,{},reqHeader)
}

// admin side

// **get users
export const GetUseradminAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getAllUsers`,{},reqHeader)
}

//admin side 
//update admin
export const updateAdminAPI = async(reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/update-admin`,reqBody,reqHeader)
}
//get admin
export const getAdminAPI = async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/get-admin`,{},reqHeader)
}

//update user
export const updateUserAPI = async(reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/update-user`,reqBody,reqHeader)
}

export const paymentAPI = async(reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/makePayment`,reqBody,reqHeader)
}