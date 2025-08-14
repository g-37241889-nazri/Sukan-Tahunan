
'use client';

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { db } from '@/lib/firebase';
import { ref, onValue, set, update, push, child, get } from 'firebase/database';
import type { Athlete, Event, Result, PastChampionship } from '@/lib/types';
import { 
    athletes as initialAthletes, 
    events as initialEvents, 
    results as initialResults,
    pastRecords as initialPastRecords
} from '@/lib/data';

type AppContextType = {
  athletes: Athlete[];
  setAthletes: (athletes: Athlete[]) => void;
  events: Event[];
  setEvents: (events: Event[]) => void;
  results: Result[];
  setResults: (results: Result[]) => void;
  pastRecords: PastChampionship[];
  addResult: (result: Omit<Result, 'id'>) => void;
  updateResult: (eventId: string, athleteId: string, data: Partial<Omit<Result, 'eventId' | 'athleteId'>>) => void;
  addAthlete: (athlete: Omit<Athlete, 'id'>) => Promise<void>;
  updateAthlete: (athleteId: string, data: Partial<Athlete>) => Promise<void>;
  deleteAthlete: (athleteId: string) => Promise<void>;
  addEvent: (event: Omit<Event, 'id'>) => Promise<void>;
  updateEvent: (eventId: string, data: Partial<Event>) => Promise<void>;
  deleteEvent: (eventId: string) => Promise<void>;
  addPastRecord: (record: Omit<PastChampionship, 'id'>) => Promise<void>;
  updatePastRecord: (recordId: string, data: Partial<PastChampionship>) => Promise<void>;
  deletePastRecord: (recordId: string) => Promise<void>;
  loading: boolean;
};

export const AppContext = createContext<AppContextType>({
  athletes: [],
  setAthletes: () => {},
  events: [],
  setEvents: () => {},
  results: [],
  setResults: () => {},
  pastRecords: [],
  addResult: () => {},
  updateResult: () => {},
  addAthlete: async () => {},
  updateAthlete: async () => {},
  deleteAthlete: async () => {},
  addEvent: async () => {},
  updateEvent: async () => {},
  deleteEvent: async () => {},
  addPastRecord: async () => {},
  updatePastRecord: async () => {},
  deletePastRecord: async () => {},
  loading: true,
});

// Helper to seed data if the database is empty
const seedDatabase = async () => {
    console.log("Seeding database with initial data...");
    const initialData = {
        athletes: initialAthletes.reduce((acc, obj) => ({...acc, [obj.id]: obj }), {}),
        events: initialEvents.reduce((acc, obj) => ({...acc, [obj.id]: obj }), {}),
        results: initialResults.reduce((acc, obj) => ({...acc, [`${obj.eventId}_${obj.athleteId}`]: obj }), {}),
        pastRecords: initialPastRecords.reduce((acc, obj) => ({...acc, [obj.id]: obj }), {}),
    };
    await set(ref(db), initialData);
};


export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [athletes, setAthletesState] = useState<Athlete[]>([]);
  const [events, setEventsState] = useState<Event[]>([]);
  const [results, setResultsState] = useState<Result[]>([]);
  const [pastRecords, setPastRecordsState] = useState<PastChampionship[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const dbRef = ref(db);
    const unsubscribe = onValue(dbRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const athletesArray = data.athletes ? Object.values(data.athletes) : [];
        const eventsArray = data.events ? Object.values(data.events) : [];
        const resultsArray = data.results ? Object.values(data.results) : [];
        const pastRecordsArray = data.pastRecords ? Object.values(data.pastRecords) : [];
        
        setAthletesState(athletesArray as Athlete[]);
        setEventsState(eventsArray as Event[]);
        setResultsState(resultsArray as Result[]);
        setPastRecordsState(pastRecordsArray as PastChampionship[]);
      } else {
        seedDatabase();
      }
      setLoading(false);
    }, {
      onlyOnce: false
    });

    return () => unsubscribe();
  }, []);

  const addResult = (result: Omit<Result, 'id'>) => {
    const resultId = `${result.eventId}_${result.athleteId}`;
    const resultRef = ref(db, `results/${resultId}`);
    set(resultRef, result);
  };

  const updateResult = async (eventId: string, athleteId: string, data: Partial<Omit<Result, 'eventId' | 'athleteId'>>) => {
     const resultId = `${eventId}_${athleteId}`;
     const resultRef = ref(db, `results/${resultId}`);

     const cleanData = Object.fromEntries(
        Object.entries(data).filter(([, v]) => v !== undefined)
     );

    const snapshot = await get(resultRef);
    if (snapshot.exists()) {
        await update(resultRef, cleanData);
    } else {
        const initialResult = {
            eventId,
            athleteId,
            ...cleanData,
        }
        await set(resultRef, initialResult);
    }
  };
  
  const addAthlete = async (athlete: Omit<Athlete, 'id'>) => {
    const newId = push(child(ref(db), 'athletes')).key;
    if (newId) {
        await set(ref(db, `athletes/${newId}`), { ...athlete, id: newId });
    }
  };

  const updateAthlete = async (athleteId: string, data: Partial<Athlete>) => {
    await update(ref(db, `athletes/${athleteId}`), data);
  };

  const deleteAthlete = async (athleteId: string) => {
    await set(ref(db, `athletes/${athleteId}`), null);
    
    const updates: {[key: string]: null} = {};
    results.forEach(r => {
        if(r.athleteId === athleteId) {
            updates[`/results/${r.eventId}_${r.athleteId}`] = null;
        }
    });
    if (Object.keys(updates).length > 0) {
      await update(ref(db), updates);
    }
  };

  const addEvent = async (event: Omit<Event, 'id'>) => {
    const newId = push(child(ref(db), 'events')).key;
     if (newId) {
        await set(ref(db, `events/${newId}`), { ...event, id: newId });
    }
  };

  const updateEvent = async (eventId: string, data: Partial<Event>) => {
    await update(ref(db, `events/${eventId}`), data);
  };

  const deleteEvent = async (eventId: string) => {
    await set(ref(db, `events/${eventId}`), null);

    const updates: {[key: string]: null} = {};
    results.forEach(r => {
        if (r.eventId === eventId) {
            updates[`/results/${r.eventId}_${r.athleteId}`] = null;
        }
    });

    if (Object.keys(updates).length > 0) {
        await update(ref(db), updates);
    }
  };

  const addPastRecord = async (record: Omit<PastChampionship, 'id'>) => {
    const newId = push(child(ref(db), 'pastRecords')).key;
    if (newId) {
      const cleanRecord = Object.fromEntries(
        Object.entries(record).filter(([, v]) => v !== undefined)
      );
      await set(ref(db, `pastRecords/${newId}`), { ...cleanRecord, id: newId });
    }
  };

  const updatePastRecord = async (recordId: string, data: Partial<PastChampionship>) => {
    const cleanData = Object.fromEntries(
        Object.entries(data).filter(([, v]) => v !== undefined)
     );
    await update(ref(db, `pastRecords/${recordId}`), cleanData);
  };

  const deletePastRecord = async (recordId: string) => {
    await set(ref(db, `pastRecords/${recordId}`), null);
  };

  const setAthletes = (athletes: Athlete[]) => {
     const updates = athletes.reduce((acc, athlete) => ({...acc, [`/athletes/${athlete.id}`]: athlete }), {});
     update(ref(db), updates);
  };
   const setEvents = (events: Event[]) => {
     const updates = events.reduce((acc, event) => ({...acc, [`/events/${event.id}`]: event }), {});
     update(ref(db), updates);
  };
   const setResults = (results: Result[]) => {
     const updates = results.reduce((acc, result) => ({...acc, [`/results/${result.eventId}_${result.athleteId}`]: result }), {});
     update(ref(db), updates);
  };


  return (
    <AppContext.Provider value={{ 
        athletes, 
        setAthletes, 
        events, 
        setEvents, 
        results, 
        setResults, 
        pastRecords,
        addResult, 
        updateResult,
        addAthlete,
        updateAthlete,
        deleteAthlete,
        addEvent,
        updateEvent,
        deleteEvent,
        addPastRecord,
        updatePastRecord,
        deletePastRecord,
        loading
    }}>
      {children}
    </AppContext.Provider>
  );
};
