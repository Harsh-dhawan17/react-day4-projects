import React from 'react';
import StopWatch from './StopWatch.jsx';
import AutoFocus from './AutoFocus.jsx';
import VedioControls from './VedioControls.jsx';
import PreviousState from './PreviousState.jsx';
import ScrollToSection from './ScrollToSection.jsx';



function App() {
return (
  <>
    <div>
      <StopWatch />
      <AutoFocus />
      <PreviousState />
      <ScrollToSection />
      <VedioControls />
    </div>
  </>

);
}

export default App;
