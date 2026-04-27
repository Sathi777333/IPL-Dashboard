import './index.css'

const MatchCard = props => {
  const {matchDetails} = props
  const {competingTeam, competingTeamLogo, matchStatus, result} = matchDetails

  const getColorClass = () => {
    switch (matchStatus) {
      case 'Lost':
        return 'lost'
      case 'Won':
        return 'won'
      default:
        return ''
    }
  }

  return (
    <div className="match-card">
      <li className="match-card-list">
        <div className="competingTeamLogo">
          <img
            className="competingTeamLogo"
            src={competingTeamLogo}
            alt={`competing team ${competingTeam}`}
          />
        </div>
        <p className="competingTeam">{competingTeam}</p>
        <p className="matchStatus">{result}</p>
        <p className={getColorClass()}>{matchStatus}</p>
      </li>
    </div>
  )
}

export default MatchCard
