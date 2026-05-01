import React from 'react'

const UpdateComp = OriginalComp => {
  class NewComp extends React.Component{
    render(){
      return <OriginalComp {...this.props} name={this.props.name || "The User"} />
    }
  }
  return NewComp;
}
export default UpdateComp;