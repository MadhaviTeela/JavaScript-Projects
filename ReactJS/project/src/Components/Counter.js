import React,{Component} from 'react'
import UpdateComp from './HigherOrder'

export class Counter extends Component{
  constructor(props) {
    super(props)
  
    this.state = {
       count : 0  
    }
  }
  IncrementCount = () => {
    this.setState({count : this.state.count + 1});
  }
  render(){
      return(
        <div>
          <button onMouseEnter = {this.IncrementCount}>
            {this.props.name} incremented to {this.state.count}</button>
        </div>
      )
  }
  
}
export default UpdateComp(Counter);