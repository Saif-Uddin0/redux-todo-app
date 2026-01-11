import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

const Todo = () => {
    const [text,setText] = useState('');
    const [editId, setEdirId] = useState(null);

    const todos = useSelector((state => state.todos));
    const disptach = useDispatch();
    

    useEffect(()=>{
        const savedTodos = JSON.parse(localStorage.getItem("todos")) || []
    },[])

    return (
        <div>
            
        </div>
    );
};

export default Todo;