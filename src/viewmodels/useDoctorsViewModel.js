// src/features/doctors/viewModels/useDoctorsViewModel.js
import {
  fetchDoctors,
  createDoctor,
  updateDoctor,
  deleteDoctor,
  setCurrentDoctor,
  clearCurrentDoctor,
  selectAllDoctors,
  selectDoctorsStatus,
  selectDoctorsError,
  selectCurrentDoctor
} from '../models/doctorsSlice';

import { useEntityViewModel } from '../utils/useEntityViewModel';
import { useMemo } from 'react'; // Add this import

export const useDoctorsViewModel = () => {
  const initialFormState = useMemo(() => ({
    name: '',
    specialty: '',
    email: '',
    phone: ''
  }), []);

  return useEntityViewModel({
    selectors: {
      selectAll: selectAllDoctors,
      selectStatus: selectDoctorsStatus,
      selectError: selectDoctorsError,
      selectCurrent: selectCurrentDoctor
    },
    actions: {
      fetchAll: fetchDoctors,
      create: createDoctor,
      update: updateDoctor,
      remove: deleteDoctor,
      setCurrent: setCurrentDoctor,
      clearCurrent: clearCurrentDoctor
    },
    initialFormState
  });
};
