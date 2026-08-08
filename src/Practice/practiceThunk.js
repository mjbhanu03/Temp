import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchData = createAsyncThunk("/auth", async (_, thunkApi) => {
  try {
    const res = await fetch("http://localhost:3000");
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error)
    return thunkApi.rejectWithValue(error.message)
  }
});
