import { createContext, useContext, useReducer, useEffect } from 'react';

const FitnessContext = createContext();

const initialState = {
  profile: { name: 'Athlete', age: 25, weight: 70, height: 175, gender: 'male' },
  workouts: [],
  goals: [
    { id: 1, title: 'Weekly Workouts', target: 5, unit: 'sessions', type: 'weekly_workouts' },
    { id: 2, title: 'Weekly Calories', target: 2000, unit: 'kcal', type: 'weekly_calories' },
  ],
};

function reducer(state, { type, payload }) {
  switch (type) {
    case 'ADD_WORKOUT':    return { ...state, workouts: [payload, ...state.workouts] };
    case 'DELETE_WORKOUT': return { ...state, workouts: state.workouts.filter(w => w.id !== payload) };
    case 'UPDATE_PROFILE': return { ...state, profile: { ...state.profile, ...payload } };
    case 'ADD_GOAL':       return { ...state, goals: [...state.goals, payload] };
    case 'DELETE_GOAL':    return { ...state, goals: state.goals.filter(g => g.id !== payload) };
    case 'LOAD':           return payload;
    default:               return state;
  }
}

export function FitnessProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState, (init) => {
    try {
      const saved = localStorage.getItem('fitness_data');
      return saved ? JSON.parse(saved) : init;
    } catch { return init; }
  });

  useEffect(() => {
    localStorage.setItem('fitness_data', JSON.stringify(state));
  }, [state]);

  return <FitnessContext.Provider value={{ state, dispatch }}>{children}</FitnessContext.Provider>;
}

export const useFitness = () => useContext(FitnessContext);
