import { useState } from 'react'

import './App.css'

function App() {
  const [studentList, setStudentList] = useState([]);
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [indexSelected, setIndexSelected] = useState(-1);
  const [error, setError] = useState("")

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  const validate = () => {
    const name = form.name.trim();
    const phone = form.phone.trim();
    const email = form.email.trim();

    if (!name || !phone || !email) {
      setError("Student's name, phone number or email can't be blank.");
      return false;
    }

    if (!/^[A-Za-zÀ-ỹ]+(?: [A-Za-zÀ-ỹ]+)*$/.test(name)) {
      setError("Wrong student name format!");
      return false;
    }

    if (!(/^(03|05|07|08|09)\d{8}$/.test(phone))) {
      setError("Wrong phone number format!");
      return false;
    }


    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Wrong email format!");
      return false;
    }

    setError("");
    return true;
  }

  const handleDelete = (index) => {
    const newStudentList = studentList.filter((_, idx) => idx !== index);
    setStudentList(newStudentList);
    setIndexSelected(-1);
  }

  const handleSelect = (index) => {
    const selectedStudent = studentList[index];

    setForm({
      name: selectedStudent.name,
      phone: selectedStudent.phone,
      email: selectedStudent.email,
    });

    setIndexSelected(index);
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return;

    const studentData = { name: form.name.trim(), phone: form.phone.trim(), email: form.email.trim() }

    if (indexSelected > -1) {
      const updatedList = studentList.map((student, idx) =>
        idx === indexSelected ? studentData : student);
      setStudentList(updatedList);
    } else {
      setStudentList([...studentList, studentData]);
    }

    setForm({ name: "", phone: "", email: "" });
    setIndexSelected(-1);
  }

  return (
    <>
      <h1>Student management</h1>
      <form onSubmit={handleSubmit}>
        <p>{error}</p>
        <h5>Student's name: </h5>
        <input type="text" name="name" value={form.name} onChange={handleChange} placeholder='Name of the student.' />
        <h5>Student's phone number:</h5>
        <input type="text" name="phone" value={form.phone} onChange={handleChange} placeholder='Phone number of the student.' />
        <h5>Student's email:</h5>
        <input type="text" name="email" value={form.email} onChange={handleChange} placeholder='Email of the student.' />
        <button type='submit'>Submit</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone number</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {studentList.map((student, index) => <tr key={index}>
            <td >{student.name}</td>
            <td>{student.phone}</td>
            <td>{student.email}</td>
            <td><button onClick={() => { handleDelete(index) }}>Delete</button> ・ <button onClick={() => { handleSelect(index) }}>Edit</button></td>
          </tr>)}
        </tbody>
      </table>
    </>
  )
}

export default App
