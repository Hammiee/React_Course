// npm run dev

import './App.css'
import catImg from './assets/cat.jpg'

import IntroductionBox from './components/Introduction';
import ContactBox from './components/Contact';
import SectionsBox from './components/Sections';

import type {Skill} from './components/RadarChart';

function App() {

  const catSkills: Skill[] = [
    {name: "springiness", level: 5},
    {name : "brain cells", level: 1},
    {name : "loudness", level: 5},
    {name : "stretchiness", level: 4},
    {name : "liquidness", level: 5},
    {name : "friendliness", level: 3},
  ];
  const infoText = "Im a perfect cat to own. I will eat all your treats and destroy all your plants. I LOVE RAW MEAT. Last christmas i even jumped to the top of that weird bush. You need to give me pets daily and play with me for at least 3 hours.";

  return (
    <div className="app">
      <div className="card">
        <IntroductionBox photo = {catImg} name='Bella Meow' position='Chief Mammal' company='your home' />
        <ContactBox phone ="123 456 789" email = "przygarnij.mnie@schronisko.com" website ="www.bellaM3oW.com"/>
        <SectionsBox type="about" title ="about mew" info = {infoText} />
        <SectionsBox type="skills" title ="skills" skills = {catSkills} />
      </div>
    </div>
  )
}

export default App
