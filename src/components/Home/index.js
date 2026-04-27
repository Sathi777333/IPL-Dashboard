import {Component} from 'react'
import Loader from 'react-loader-spinner'
import TeamCard from '../TeamCard'

import './index.css'

class Home extends Component {
  state = {teamsList: [], isLoader: true}

  componentDidMount() {
    this.iplTeamdetailsList()
  }

  iplTeamdetailsList = async () => {
    const response = await fetch('https://apis.ccbp.in/ipl')
    const data = await response.json()

    const formattedData = data.teams.map(items => ({
      name: items.name,
      id: items.id,
      teamImageUrl: items.team_image_url,
    }))
    this.setState({teamsList: formattedData, isLoader: false})
  }

  renderLoadingHomeData = () => {
    const {teamsList, isLoader} = this.state
    return (
      <div className="cricketTeam-backgroundImage">
        <div className="ipl-image-heading">
          <img
            className="ipl-logImage"
            src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
            alt="ipl logo"
          />
          <h1 className="ipl-logoHeading">IPL Dashboard</h1>
        </div>
        {isLoader ? (
          <div className="loader-home" data-testid="loader">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />{' '}
          </div>
        ) : (
          <ul className="iplTeamList-conatainer">
            {teamsList.map(items => (
              <TeamCard key={items.id} iplTeamList={items} />
            ))}
          </ul>
        )}
      </div>
    )
  }

  render() {
    return this.renderLoadingHomeData()
  }
}

export default Home
