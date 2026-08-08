import { configureStore } from "@reduxjs/toolkit";
import PracticeProvider from "../Practice/PracticeProvider.js"

const store = configureStore({
reducer: { 
  practice: PracticeProvider 
}
}) 

export default store