
"use client";

import { useState, useEffect, useCallback } from 'react';
import type { Assessment } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

const STORAGE_KEY = 'athyra-assessments';

function getAssessmentsFromStorage(): Assessment[] {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const items = window.localStorage.getItem(STORAGE_KEY);
    return items ? JSON.parse(items) : [];
  } catch (error) {
    console.error('Error reading from localStorage', error);
    return [];
  }
}

function saveAssessmentsToStorage(assessments: Assessment[]) {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(assessments));
  } catch (error) {
    console.error('Error writing to localStorage', error);
  }
}

export function useAssessments() {
  const { toast } = useToast();
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    setAssessments(getAssessmentsFromStorage());
    setIsInitialized(true);
  }, []);

  const addAssessment = useCallback(
    (newAssessmentData: Omit<Assessment, 'id' | 'date'>): Assessment => {
      const assessmentWithMeta: Assessment = {
        ...newAssessmentData,
        id: new Date().getTime().toString(),
        date: new Date().toISOString(),
      };

      const updatedAssessments = [assessmentWithMeta, ...assessments];
      setAssessments(updatedAssessments);
      saveAssessmentsToStorage(updatedAssessments);

      toast({
        title: "Assessment Saved!",
        description: "Your new performance report is now in your history.",
      });
      
      return assessmentWithMeta;
    },
    [assessments, toast]
  );

  const getAssessmentById = useCallback(
    (id: string): Assessment | undefined => {
      return assessments.find((assessment) => assessment.id === id);
    },
    [assessments]
  );

  return { assessments, addAssessment, getAssessmentById, isInitialized };
}
