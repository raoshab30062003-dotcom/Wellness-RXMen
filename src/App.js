// import './App.css';
import Awarness from './component/Awarness';
import CalltoAction from './component/CalltoAction';
import Faq from './component/Faq';
import Feedback from './component/Feedback';
import FooterSection from './component/FooterSection';
import Guranted_page from './component/Guranted_page';
import Heropage from './component/Heropage';
import Program_breakdown from './component/Program_breakdown';
import Reviews from './component/Reviews';
import StorySection from './component/StorySection';
import TrustBadges from './component/TrustBadges';
import UspSection from './component/UspSection';

function App() {
  return (
    <div className="App">
     <Heropage/>
     <TrustBadges/>
     <StorySection/>
     <Awarness/>
     <Feedback/>
     <UspSection/>
     <Program_breakdown/>
     <Guranted_page/>
     <Reviews/>
     <Faq/>
     <CalltoAction/>
     <FooterSection/>
    </div>
  );
}

export default App;
