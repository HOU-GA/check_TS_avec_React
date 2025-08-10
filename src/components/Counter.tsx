import React, { Component } from 'react'; 

//interface pour le state
interface counterState{
    count?: number,
    
}
class Counter extends Component<counterState> { 
state = {
 count: 0,
 
 }; increment = () => {
 this.setState({ count: this.state.count + 1 }); 
}
render() { 
return( 
 <div> 
<p className='m-10'>Count: {this.state.count}</p> 
<button onClick={this.increment}>Increment</button> 
</div>)
 }
 } 
export default Counter;