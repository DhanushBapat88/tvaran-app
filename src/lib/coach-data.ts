import type { Assessment } from './types';

export interface Athlete {
  id: string;
  name: string;
  age: number;
  sport: string;
  avatarUrl: string;
  assessments: Assessment[];
  latestOverallScore: number;
}

const generateAssessments = (count: number, sport: string): Assessment[] => {
  const assessments: Assessment[] = [];
  let currentScore = 60 + Math.random() * 15;
  for (let i = 0; i < count; i++) {
    const date = new Date();
    date.setMonth(date.getMonth() - (count - i));
    currentScore += (Math.random() - 0.4) * 5;
    currentScore = Math.max(50, Math.min(95, currentScore));
    
    assessments.push({
      id: `${new Date().getTime()}-${i}`,
      date: date.toISOString(),
      sport: sport,
      overallScore: Math.round(currentScore),
      speed: Math.round(Math.random() * 20 + 70),
      agility: Math.round(Math.random() * 20 + 70),
      strength: Math.round(Math.random() * 20 + 70),
      technique: Math.round(Math.random() * 20 + 70),
      strengths: 'Demonstrates good form and consistency.',
      areasForImprovement: 'Needs to work on explosive power and reaction time.',
    });
  }
  return assessments.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

const cricketAssessments1 = generateAssessments(5, "Cricket");
const footballAssessments1 = generateAssessments(8, "Football");
const basketballAssessments1 = generateAssessments(4, "Basketball");
const athleticsAssessments1 = generateAssessments(6, "Athletics");
const hockeyAssessments1 = generateAssessments(7, "Hockey");


export const mockAthletes: Athlete[] = [
  {
    id: '1',
    name: 'Aarav Sharma',
    age: 18,
    sport: 'Cricket',
    avatarUrl: 'https://picsum.photos/seed/101/200/200',
    assessments: cricketAssessments1,
    latestOverallScore: cricketAssessments1[0]?.overallScore || 0,
  },
  {
    id: '2',
    name: 'Priya Singh',
    age: 22,
    sport: 'Football',
    avatarUrl: 'https://picsum.photos/seed/102/200/200',
    assessments: footballAssessments1,
    latestOverallScore: footballAssessments1[0]?.overallScore || 0,
  },
  {
    id: '3',
    name: 'Rohan Mehta',
    age: 19,
    sport: 'Basketball',
    avatarUrl: 'https://picsum.photos/seed/103/200/200',
    assessments: basketballAssessments1,
    latestOverallScore: basketballAssessments1[0]?.overallScore || 0,
  },
    {
    id: '4',
    name: 'Anika Reddy',
    age: 20,
    sport: 'Athletics',
    avatarUrl: 'https://picsum.photos/seed/104/200/200',
    assessments: athleticsAssessments1,
    latestOverallScore: athleticsAssessments1[0]?.overallScore || 0,
  },
  {
    id: '5',
    name: 'Vikram Kumar',
    age: 21,
    sport: 'Hockey',
    avatarUrl: 'https://picsum.photos/seed/105/200/200',
    assessments: hockeyAssessments1,
    latestOverallScore: hockeyAssessments1[0]?.overallScore || 0,
  }
];

export const getAthleteById = (id: string): Athlete | undefined => {
    return mockAthletes.find(athlete => athlete.id === id);
}
