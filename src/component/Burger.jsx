import React from 'react'
import burgers from './burgers.js'
import '../component/Food.css'
import { Link } from 'react-router-dom'

function Burger() {
  return (
    <div>
        <div className='container'>
        {
            burgers.map((burger,index)=>(
                <article key={index}>
                    <img src={burger.url} width='80%' height='80%'/>
                    <p>{burger.name}</p>
                </article>
            ))
        }
        </div>
        <Link to='/'><button>Bact To Offer</button></Link>
        
      
    </div>
    
  )
  
}

export default Burger
