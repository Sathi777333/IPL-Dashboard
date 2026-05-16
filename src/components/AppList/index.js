import {PieChart, Pie, Legend, Cell, ResponsiveContainer} from 'recharts'

const AppList = props => {
  const {matchData} = props

  const wonCount = matchData.filter(eachWon => eachWon.matchStatus === 'Won')
    .length

  const lostCount = matchData.filter(
    eachLost => eachLost.matchStatus === 'Lost',
  ).length

  const drewCount = matchData.filter(
    each => each.matchStatus === 'Drawn' || each.matchStatus === 'Drew',
  ).length

  const data = [
    {
      count: wonCount,
      language: 'Won',
    },
    {
      count: lostCount,
      language: 'Lost',
    },
    {
      count: drewCount,
      language: 'Drew',
    },
  ]

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          cx="50%"
          cy="50%"
          data={data}
          startAngle={0}
          endAngle={360}
          innerRadius="40%"
          outerRadius="70%"
          dataKey="count"
          nameKey="language"
          label={({name, value}) => `${name}: ${value}`}
          labelLine={false}
        >
          <Cell fill="#fecba6" />
          <Cell fill="#b3d23f" />
          <Cell fill="#a44c9e" />
        </Pie>

        <Legend
          iconType="circle"
          layout="vertical"
          verticalAlign="middle"
          align="right"
        />
      </PieChart>
    </ResponsiveContainer>
  )
}

export default AppList
