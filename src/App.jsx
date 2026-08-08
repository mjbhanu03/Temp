import { useDispatch, useSelector } from "react-redux"
import { addItem, addName } from "./Practice/PracticeProvider"
import { useEffect, useState } from "react"
import { fetchData } from "./Practice/practiceThunk"
import { useFakeStore, useUsersQuery } from "./React Query/query"

const App = () => {
  const {name, items} = useSelector(state=>state.practice)
  console.log(name, items)
  const dispatch = useDispatch()
  const [tempName, setTempName] = useState("")
  const [item, setTempItem] = useState("")
  
  const {data, isLoading, error} = useUsersQuery()
  const {data: fakeData, isLoading: load, error: e} = useFakeStore()

  useEffect(()=>{
    // dispatch(fetchData())
    console.log(data)
    console.log(fakeData)
  }, [data, fakeData])

  return (
    <>
    <form onSubmit={(e)=>{
      e.preventDefault()
      dispatch(addName(tempName))
    }}>
      <label htmlFor="">Name:</label>
      <input type="text" onChange={e=>setTempName(e.target.value)}/>
      <button>Submit</button>
    </form>
    <form onSubmit={(e)=>{
      e.preventDefault()
      dispatch(addItem(item))
    }}>
      <label htmlFor="">Name:</label>
      <input type="text" onChange={e=>setTempItem(e.target.value)}/>
      <button>Submit</button>
    </form>
      </>
  )
}

export default App
