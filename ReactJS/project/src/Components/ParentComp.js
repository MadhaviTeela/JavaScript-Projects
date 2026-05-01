import React, { Component } from 'react'
import PureComponent from './PureComponent'

class ParentComp extends Component {
  constructor(props) {
    super(props)
  
    this.state = {
       name : 'Simplilearn'
    }
  }
  componentDidMount(){
    setInterval(() => {
      this.setState({
        name : 'Simplilearn'
      })
    },3000)
  }
  render() {
    return (
      <div>I'm the Parent Component
        <RegularComponent name = {this.state.name} />
        <PureComponent name = {this.state.name} /> 
      </div>
    )
  }
}

export default ParentComp