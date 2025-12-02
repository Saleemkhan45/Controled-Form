import React, { useState } from 'react'

const MultipInpuInOnState = () => {
    const [form, setForm] = useState({
        Name: "",
        Email: "",
        Age: ""

    });

    const handleChange = (e) => {
     setForm({
        ...form,
        [e.target.name]: e.target.value
     })
    }
  return (
    <div>
<input name='Name' onChange={handleChange} />
<input name='Email' onChange={handleChange} />
<input name='Age' onChange={handleChange} />
    </div>
  )
}

export default MultipInpuInOnState