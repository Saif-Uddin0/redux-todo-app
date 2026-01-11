import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
    name: 'todos',
    initialState: [],
    reducers:{
        addTodo:(state , action)=>{
            state.push({id: Date.now() , text:action.payload , complete:false})
        },
        togolTodo:(state , action)=>{
            const todo = state.find((todo) => todo.id === action.payload) ;
            if(todo){
                todo.complete = !todo.complete;
            }
        },
        removeTodo: (state,action) =>{
            return state.filter((todo) => todo.id !== action.payload)
        }
    }
})


export const {addTodo , togolTodo, removeTodo} = todoSlice.actions;
export default todoSlice.reducer