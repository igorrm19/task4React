import './App.css'
import { useState } from 'react'

function App() {
  const [name, setName] = useState('');
  const [coments, setComents] = useState('');

  return (
    <>
      <div className="container">
        <h1>Live Preview Feedback</h1>
        <form>
          <label htmlFor="name">Name</label>
          <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} />
          <label htmlFor="coments">Coments</label>
          <textarea id="coments" value={coments} onChange={(e) => setComents(e.target.value)}></textarea>
          <button type="submit">Submit</button>
        </form>
      </div>
    </>
  )
}

export default App
