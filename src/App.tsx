import { NavTabs } from "./components/NavTabs";
import { FeedbackForm } from "./features/feedback/FeedbackForm";
import { Analytics } from "@vercel/analytics/react"
import './App.css';

function App() {
  return (
    <>
      <Analytics />
      <NavTabs />
      <FeedbackForm />
    </>
  )
}

export default App;