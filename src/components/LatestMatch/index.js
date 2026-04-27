import './index.css'

const LatestMatch = props => {
  const {latestMatchResult} = props
  const {
    umpires,
    result,
    manOfTheMatch,
    date,
    venue,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
  } = latestMatchResult
  return (
    <div>
      <div className="competingTeamLogo-container">
        <div>
          <p className="competingTeam">{competingTeam}</p>
          <p className="date">{date}</p>
          <p className="second-level-heading">{venue}</p>
          <p className="second-level-heading">{result}</p>
        </div>
        <div className="competingTeamLogo">
          <img
            className="competingTeamLogo"
            src={competingTeamLogo}
            alt={`latest match ${competingTeam}`}
          />
        </div>
        <div className="competingTeam-rightAlign">
          <p className="second-level-heading">First Innings</p>
          <p className="secondInnings">{firstInnings}</p>
          <p className="second-level-heading">Second Innings</p>
          <p className="secondInnings">{secondInnings}</p>
          <p className="second-level-heading">Man OfThe Match</p>
          <p className="secondInnings">{manOfTheMatch}</p>
          <p className="second-level-heading">Umpires</p>
          <p className="secondInnings">{umpires}</p>
        </div>
      </div>
    </div>
  )
}

export default LatestMatch
