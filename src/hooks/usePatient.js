import { useState } from 'react';
import { PATIENTS } from '../data/mockData';

/**
 * Hook that manages the currently selected patient and active POD tab.
 */
export function usePatient() {
  const [selectedPatientId, setSelectedPatientId] = useState(PATIENTS[0].id);
  const [activePOD, setActivePOD] = useState(null); // null = latest

  const selectedPatient = PATIENTS.find((p) => p.id === selectedPatientId) ?? PATIENTS[0];

  // Derive the active POD index: default to currentPOD
  const podIndex = activePOD !== null ? activePOD : selectedPatient.currentPOD;

  function selectPatient(id) {
    setSelectedPatientId(id);
    setActivePOD(null); // reset to latest when switching patient
  }

  return { selectedPatient, podIndex, selectPatient, setActivePOD };
}
