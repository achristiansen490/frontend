import './App.css'
import collegeBasketballData from './CollegeBasketballTeams.json'

type Team = {
  tid: number
  school: string
  name: string
  city: string
  state: string
}

type TeamData = {
  teams: Team[]
}

function HeadingSection() {
  return (
    <header className="page-header">
      <h1>NCAA College Basketball Teams</h1>
      <p>
        Explore schools, mascots, and home locations for teams across college
        basketball.
      </p>
    </header>
  )
}

function TeamCard({ team }: { team: Team }) {
  return (
    <article className="team-card">
      <h2>{team.school}</h2>
      <p>
        <strong>Mascot:</strong> {team.name}
      </p>
      <p>
        <strong>Location:</strong> {team.city}, {team.state}
      </p>
    </article>
  )
}

function TeamList({ teams }: { teams: Team[] }) {
  return (
    <section className="team-list">
      {teams.map((team) => (
        <TeamCard key={team.tid} team={team} />
      ))}
    </section>
  )
}

function App() {
  const { teams } = collegeBasketballData as TeamData

  return (
    <main className="app">
      <HeadingSection />
      <TeamList teams={teams} />
    </main>
  )
}

export default App
