import React from 'react'
import fries from './fries'
import '../component/Food.css'
import { Link } from 'react-router-dom'
function Frie() {
  return (
    <div>
      <div className='container'>
      {
        fries.map((frie,index)=>(
            <article key={index}>
                <img src={frie.url} width='200px' height='140px' />
                <p><strong>{frie.name}</strong></p>
            </article>
        ))
      }
      </div>
       
       <Link to='/'><button>Bact To Offer</button></Link>
    </div>
  )
}

export default Frie
