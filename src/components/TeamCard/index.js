import {Component} from 'react'
import {Link} from 'react-router-dom'
import './index.css'

class TeamCard extends Component {
  render() {
    const {iplTeamList} = this.props
    const {name, teamImageUrl, id} = iplTeamList
    return (
      <Link to={`/team-matches/${id}`} className="team-card-link">
        <li className="teamImageUrl-bgContainer">
          <img className="teamImageUrl" src={teamImageUrl} alt={name} />
          <p className="teamCard-heading">{name}</p>
        </li>
      </Link>
    )
  }
}

export default TeamCard
