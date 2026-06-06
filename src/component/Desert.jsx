import React from 'react'
import deserts from './deserts'
import '../component/Food.css'
import { Link } from 'react-router-dom'
function Desert() {
  return (
    <div>
        <div className='container'>
        {
            deserts.map((desert,index)=>(
                <article key={index}>
                    <img src={desert.url} width='120px' height='110px'/>
                    <p><strong>{desert.name}</strong></p>
                </article>
            ))
        }
      </div>
      
       <Link to='/'><button>Bact To Offer</button></Link>
    </div>
  )
}

export default Desert
