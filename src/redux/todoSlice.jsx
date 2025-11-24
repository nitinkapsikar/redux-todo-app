import { createSlice } from "@reduxjs/toolkit";


const todoSlice = createSlice({
 
    name:"todoSlice",
    initialState:{
        tasks:[]
    },

    reducers:{
        addTodo:(state,action)=>{
           const newTodo={
                id:Date.now(),
                text:action.payload,
                completed:false
            }

            state.tasks.push(newTodo)

        },

        toggelTodo:(state,action)=>{
            state.tasks = state.tasks.map((task)=>
                task.id === action.payload ?
            {...task,completed:!task.completed}:task
        )
        },

        deleteTodo:(state,action)=>{
            state.tasks = state.tasks.filter((task)=>{
                task.id != action.payload
            })
        },

        updateTodo: (state, action) => {
            const { id, newText } = action.payload;
            const t = state.tasks.find((x) => x.id === id);
            if (t) t.text = newText;
         },


    }
    

})

export const {addTodo,toggelTodo,deleteTodo,updateTodo} = todoSlice.actions
export default todoSlice.reducer