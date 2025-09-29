import React from 'react'
import { use } from 'react'
import { useState } from 'react'

const chatBox = () => {

    const [note,setNote]=useState("")
    const [notes,setNotes]=useState(["This is your first note","Welcome to the notes app !"])

    function AddNote(){
        if(note.trim() === ""){
            alert("Enter Something")
        }else{
            setNotes([...notes,note])
            setNote("")
        }
    }

    

  return (
    <div className="main-container">

            <nav>
                <div className="navbar">
                    <h1>Notes App</h1>
                </div>
            </nav>
        <div className="container">
            <div className="content">
                {
                     notes.map((n,index)=>{
                         return <div className='notes'>
                            <p key={index}>{n}</p>
                         </div>
    
                    })
                }

            </div>

           <div className="inputSection">
             <input type="text" placeholder='Type Your Note ...' value={note} onChange={(e)=>setNote(e.target.value)} />
            <button onClick={AddNote}>+</button>
           </div>
        </div>

    </div>
  )
}

export default chatBox