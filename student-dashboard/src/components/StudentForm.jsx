import { useState } from "react";

export default function StudentForm(){
    const [form, setForm] = useState({
        name: "",
        email: "",
        age: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }
    //  f = {name:"", email:"", age:""} - previous state of our form
// ...f = copies and pastes the previous state of the form
//  f = {name:"Dedan", email:"dedan@gmail.com", age:"34"}

    const handleSubmit = (e) => {
        e.preventDefault();
        // onSubmit(form);
        if(!form.name || !form.email || !form.age) return;
        setForm({
            name: "",
            email: "",
            age: ""
        });
    }

    return(
        <form onSubmit={handleSubmit} className="rounded-xl border bg-white p-4 flex flex-wrap gap-2">
            <input 
                name="name" 
                value={form.name}
                onChange={handleChange}
                placeholder="Name" 
                className="boarder rounded-lg px-3 py-2 flex-1"/>
            <input 
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
                className="boarder rounded-lg px-3 py-2 flex-1"/>
            <input 
            name="age"
            value={form.age}
            onChange={handleChange}
            placeholder="Age"
            className="boarder rounded-lg px-3 py-2 w-24"/>

            <button className="bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700">Add</button>
        </form>
    );
}