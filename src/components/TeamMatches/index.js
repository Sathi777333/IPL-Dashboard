import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'
import AppList from '../AppList'
import './index.css'

class TeamMatches extends Component {
  state = {
    teamBannerUrl: '',
    latestMatchDetails: {},
    matchCardList: [],
    isLoading: true,
  }

  componentDidMount() {
    this.teamMatchesList()
  }

  backToHomeScreen = () => {
    const {history} = this.props
    Cookies.remove('jwt_token')
    history.replace('/')
  }

  teamMatchesList = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()

    const latestMatchs = {
      umpires: data.latest_match_details.umpires,
      result: data.latest_match_details.result,
      manOfTheMatch: data.latest_match_details.man_of_the_match,
      id: data.latest_match_details.id,
      date: data.latest_match_details.date,
      venue: data.latest_match_details.venue,
      competingTeam: data.latest_match_details.competing_team,
      competingTeamLogo: data.latest_match_details.competing_team_logo,
      firstInnings: data.latest_match_details.first_innings,
      secondInnings: data.latest_match_details.second_innings,
      matchStatus: data.latest_match_details.match_status,
    }
    const matchCards = data.recent_matches.map(eachMatch => ({
      id: eachMatch.id,
      competingTeam: eachMatch.competing_team,
      competingTeamLogo: eachMatch.competing_team_logo,
      result: eachMatch.result,
      matchStatus: eachMatch.match_status,
      firstInnings: eachMatch.first_innings,
      secondInnings: eachMatch.second_innings,
    }))

    this.setState({
      latestMatchDetails: latestMatchs,
      teamBannerUrl: data.team_banner_url,
      matchCardList: matchCards,
      isLoading: false,
    })
  }

  renderLoading = () => {
    const {teamBannerUrl, latestMatchDetails, matchCardList} = this.state
    return (
      <div className="team_banner_url_container">
        <button type="button" onClick={this.backToHomeScreen}>
          Back
        </button>
        <img
          className="teamBannerUrl-images"
          src={teamBannerUrl}
          alt="team banner"
        />
        <LatestMatch latestMatchResult={latestMatchDetails} />
        <ul className="matchCardList">
          {matchCardList.map(itemsList => (
            <MatchCard key={itemsList.id} matchDetails={itemsList} />
          ))}
        </ul>
      </div>
    )
  }

  switchCaseofColor = () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    switch (id) {
      case 'KKR':
        return 'kkr'
      case 'MI':
        return 'mi'
      case 'RCB':
        return 'rcb'
      case 'RR':
        return 'rr'
      case 'CSK':
        return 'csk'
      case 'KXP':
        return 'kxp'
      case 'SH':
        return 'sh'
      case 'DC':
        return 'dc'
      default:
        return 'vi'
    }
  }

  render() {
    const {isLoading, matchCardList} = this.state
    return (
      <div className={this.switchCaseofColor()}>
        {isLoading ? (
          <div className="loader-team" data-testid="loader">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          this.renderLoading()
        )}

        {!isLoading && <AppList matchData={matchCardList} />}
      </div>
    )
  }
}

export default TeamMatches
