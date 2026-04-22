import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PlannerForm from './PlannerForm';
import WeeklyPlan from './WeeklyPlan';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PlannerForm />} />
        <Route path="/plan" element={<WeeklyPlan />} />
      </Routes>
    </Router>
  );
}

export default App;