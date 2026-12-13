import './App.css'
import Login from './Components/login'
import Profile from './Components/profile'
import UserContextProvider from './Context/UserContextProvider'

function App() {
  
  return (
    <UserContextProvider>
      <h1> Learning Context API</h1>
      <Login/>
      <Profile/>
    </UserContextProvider>
  )
}

export default App
