import './App.css'
import { useState } from 'react'

function App() {
  const [name, setName] = useState('');
  const [coments, setComents] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setName('');
    setComents('');
  };


  return (
    <>
      <div className="container">
        <h1>Live Preview Feedback</h1>
        <form onSubmit={handleSubmit}>
          <label >Nome</label>
          <input type="text" name="name" value={name} onChange={(e) => setName(e.target.value)} />
          <label >Comentarios</label>
          <textarea name="coments" value={coments} onChange={(e) => setComents(e.target.value)}></textarea>

          <button type="submit">Enviar</button>


          <div className="linha"></div>
          <div className="preview">
            <p className="preview__name">Nome: {name}</p>
            <p className="preview__coments">Comentarios: {coments}</p>
          </div>

        </form>
      </div>
    </>
  )
}

export default App
