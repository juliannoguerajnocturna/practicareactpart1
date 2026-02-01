// const Hello=props =>{
//   // const bornYear = () => {
//   //   const yearNow = new Date().getFullYear()
//   //   return yearNow - props.age
//   // }
//   const name = props.name
//   const age = props.age

//   const bornYear = () => new Date().getFullYear() - age

//   return(
//   <div>
//   <p>
//     Hello {props.name}, you are {props.age} years old
//   </p>
//   <p>So you were probably born in {bornYear()}</p>
//   </div>
//   )
// }



// const App = () => {
//   const name = 'Peter'
//   const age = 10

//   return (
//     <div>
//       <h1>Greetings</h1>
//       <Hello name="Maya" age={103} />
//       <Hello name={name} age={age} />
//     </div>
//   )
// }
// export default App
/* const App = (props) => {
  const {counter} = props
  return (
    <div>{counter}</div>
  )
}

export default App */

import { useState } from 'react'

const App = () => {

  const [ counter, setCounter ] = useState(0)
  const sumauno =() => setCounter(counter + 1)
  const sumatres =() => setCounter(counter + 3)
  const rebobinarcero =() => setCounter(0)
  // const handleClick = () => {
  //   console.log('clicked')
  // }

  // setTimeout(
  //   () => setCounter(counter + 1),
  //   1000
  // )
  // console.log('rendering...', counter)
  return (
     <div>
      <div>{counter}</div>
      {/* <button onClick={() => console.log('para que')}>
        plus
      </button> */}
      <button onClick={sumauno}>
        plus 1
      </button>
      <button onClick={sumatres}>
        plus 3
      </button>
      <button onClick={rebobinarcero}>
        zero
      </button>
    </div>
  )
}

export default App  