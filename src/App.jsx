import { RrwebPlayer } from 'rehearseur'
import 'rehearseur/style.css'

function App() {
  return (
    <div className="App" style={{ width: '100vw', height: '100vh', margin: 0, padding: 0 }}>
      <RrwebPlayer
          recordingUrl="mmf_mlops_demo.json.gz"
          annotationsUrl="mmf_mlops_demo.annotations.md" />
    </div>
  )
}

export default App
