import Home from "./Home";
import './input.css';
import {BrowserRouter, Routes, Route,} from 'react-router-dom'

import First_Edition from "./History/First_Edition";
import Creators from "./History/Creators";
import Second_Edition from "./History/Second_Edition";
import Rules_Game from "./Game/Rules_Game";
import Application from "./Game/Application";
import Detectives from "./Game/Detectives";
import Scenarios from "./Game/Scenarios";
import Items from "./Game/Items";
import Damage_And_Condition from "./Game/Damage_And_Condition";
import Bestiary from "./Game/Bestiary";
import Puzzles from "./Game/Puzzles";
import Addition_Game from "./Addition/Addition_Game";
import Addition_Detectives from "./Addition/Addition_Detectives";
import Addition_Scenarios from "./Addition/Addition_Scenarios";
import Addition_Items from "./Addition/Addition_Items";
import Addition_Damage_And_Condition from "./Addition/Addition_Damage_And_Condition";
import Addition_Bestiary from "./Addition/Addition_Bestiary";
function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home></Home>}></Route>
          <Route path="/creators" element={<Creators></Creators>}></Route>
          <Route path="/first-edition" element={<First_Edition></First_Edition>}></Route>
          <Route path="/second-edition" element={<Second_Edition></Second_Edition>}></Route>
          <Route path="/rules-game" element={<Rules_Game></Rules_Game>}></Route>
          <Route path="/application" element={<Application></Application>}></Route>
          <Route path="/detectives" element={<Detectives></Detectives>}></Route>
          <Route path="/scenarios" element={<Scenarios></Scenarios>}></Route>
          <Route path="/items" element={<Items></Items>}></Route>
          <Route path="/damage-and-condition" element={<Damage_And_Condition></Damage_And_Condition>}></Route>
          <Route path="/bestiary" element={<Bestiary></Bestiary>}></Route>
          <Route path="/puzzles" element={<Puzzles></Puzzles>}></Route>
          <Route path="/addition-game" element={<Addition_Game></Addition_Game>}></Route>
          <Route path="/addition-detectives" element={<Addition_Detectives></Addition_Detectives>}></Route>
          <Route path="/addition-scenarios" element={<Addition_Scenarios></Addition_Scenarios>}></Route>
          <Route path="/addition-items" element={<Addition_Items></Addition_Items>}></Route>
          <Route path="/addition-damage-and-condition" element={<Addition_Damage_And_Condition></Addition_Damage_And_Condition>}></Route>
          <Route path="/addition-bestiary" element={<Addition_Bestiary></Addition_Bestiary>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
// <Route path="/creators-game" element={<CreatorsGame></CreatorsGame>}></Route> 