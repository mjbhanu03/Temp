import axios from "axios"

export const fetchUsers = async () =>{
  const data = await axios.get("https://jsonplaceholder.typicode.com/posts")
  return data.data
}

export const fetchFakeUsers = async () =>{
  const response = await axios.get("https://fakestoreapi.com/products")
  console.log(response)
  return response.data
}