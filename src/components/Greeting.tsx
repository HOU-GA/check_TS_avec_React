import React from 'react'
//creation dinterface pour valider type de props
interface greetingProps{
    name: string;
}
const Greeting: React.FC<greetingProps> = ({name}) => {
  return (
    <div className='m-5'> 
      {`Hello ${name}`}
    </div>
  )
}

export default Greeting
