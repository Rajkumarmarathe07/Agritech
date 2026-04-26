import React, { createContext, useState, useEffect } from 'react';
import { wallOfFameAPI } from '../services/api';

// eslint-disable-next-line react-refresh/only-export-components
export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [honorees, setHonorees] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [categoriesData, honoreesData, submissionsData] = await Promise.all([
          wallOfFameAPI.getCategories(),
          wallOfFameAPI.getHonorees(),
          wallOfFameAPI.getSubmissions(),
        ]);

        setCategories(categoriesData);
        setHonorees(honoreesData);
        setSubmissions(submissionsData);
      } catch (error) {
        console.error('Error loading wall of fame data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const addSubmission = async (submission) => {
    const newSubmission = await wallOfFameAPI.createSubmission(submission);
    setSubmissions((current) => [newSubmission, ...current]);
  };

  const approveSubmission = async (id) => {
    const approved = await wallOfFameAPI.approveSubmission(id);
    setHonorees((current) => [approved, ...current]);
    setSubmissions((current) => current.filter((submission) => submission._id !== id));
  };

  const rejectSubmission = async (id) => {
    await wallOfFameAPI.rejectSubmission(id);
    setSubmissions((current) => current.filter((submission) => submission._id !== id));
  };

  return (
    <DataContext.Provider value={{
      honorees,
      submissions,
      categories,
      loading,
      addSubmission,
      approveSubmission,
      rejectSubmission
    }}>
      {children}
    </DataContext.Provider>
  );
};
