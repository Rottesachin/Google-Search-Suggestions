import {Component} from 'react'
import './index.css'

class SuggestionItem extends Component {
  onClickArrow = () => {
    const {suggestionDetails, updateSearchInput} = this.props
    const {id, suggestion} = suggestionDetails

    updateSearchInput(suggestion)
  }

  render() {
    const {suggestionDetails} = this.props
    const {suggestion} = suggestionDetails

    return (
      <li className="suggestion-item">
        <p>{suggestion}</p>
        <img
          src="https://assets.ccbp.in/frontend/react-js/diagonal-arrow-left-up.png"
          alt="arrow"
          className="small-image"
          onClick={this.onClickArrow}
        />
      </li>
    )
  }
}

export default SuggestionItem
