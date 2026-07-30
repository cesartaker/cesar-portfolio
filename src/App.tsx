
import './App.css'
import SectionHeader from './components/SectionHeader';
import {profile} from "./data/content"

function App() {

  return (
    <>
      <SectionHeader text={profile.eyebrow} />
      <p>{profile.paragraphs[0]}</p>
      <SectionHeader text = "02 // STACK" />
    </>
  )
}

export default App
