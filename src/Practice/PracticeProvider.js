import { createSlice } from "@reduxjs/toolkit";
import { fetchData } from "./practiceThunk";

const initialState = {
  items: ["Mai jo bhi hu"],
  name: "Me Jay",
  loading: false
}

const PracticeProvider = createSlice({
  name: "practice",
  initialState,
  reducers:{
    addItem: (state, action)=>{
      state.items.push(action.payload)
    },
    addName: (state, action)=>{
      state.name = action.payload
    }
  },
  extraReducers: (builder)=>{
    builder
    .addCase(fetchData.pending, (state)=>{
      state.loading = true
    })
    .addCase(fetchData.fulfilled, (state, action)=>{
      state.loading=false
      state.items=[...action.payload]
    })
    .addCase(fetchData.rejected, (state, action)=>{
      state.loading = false
      state.error = action.payload
    })
  }
})

export const {addItem, addName} = PracticeProvider.actions
export default PracticeProvider.reducer