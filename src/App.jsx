import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import WardOverview    from './pages/WardOverview.jsx';
import PatientDetail   from './pages/PatientDetail.jsx';
import ComplianceReport from './pages/ComplianceReport.jsx';
import { PATIENTS } from './data/mockData.js';
import styles from './App.module.css';

export default function App() {
  // 'ward' | 'patient' | 'compliance'
  const [activeView, setActiveView]       = useState('ward');
  const [selectedPatientId, setSelectedPatientId] = useState(PATIENTS[0].id);

  function navigateToPatient(id) {
    setSelectedPatientId(id);
    setActiveView('patient');
  }

  return (
    <div className={styles.root}>
      <Navbar activeView={activeView} setActiveView={setActiveView} />

      <main className={styles.main}>
        {activeView === 'ward' && (
          <WardOverview onNavigateToPatient={navigateToPatient} />
        )}
        {activeView === 'patient' && (
          <PatientDetail patientId={selectedPatientId} />
        )}
        {activeView === 'compliance' && (
          <ComplianceReport />
        )}
      </main>
    </div>
  );
}
