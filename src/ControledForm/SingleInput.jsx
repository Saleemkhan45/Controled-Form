import React, { useState } from 'react'

const SingleInput = () => {
    const [name, setName] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
          alert("Your name is : " + name);
    };
  return (
    <div>
    <form onSubmit={handleSubmit}>
         <input type="text" 
           value={name}
           placeholder='Enter name'
           onChange={(e) => setName(e.target.value)}
     />
     <button type='submit'>Submit</button>
    </form>
    </div>
  )
}

export default SingleInput