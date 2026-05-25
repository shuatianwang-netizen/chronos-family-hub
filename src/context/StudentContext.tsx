import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";

export type PetId = "cat" | "dog" | "rabbit" | "panda";

export interface StudentState {
  currentEmotion: string;
  longTermMood: string;
  selectedPet: PetId;
  learningGoal: string;
  emotionSource: "manual" | "chat" | "device" | null;
}

interface StudentContextValue extends StudentState {
  setCurrentEmotion: (e: string) => void;
  setLongTermMood: (m: string) => void;
  setSelectedPet: (p: PetId) => void;
  setLearningGoal: (g: string) => void;
  setEmotionSource: (s: StudentState["emotionSource"]) => void;
  resetEmotion: () => void;
}

const defaultState: StudentState = {
  currentEmotion: "default",
  longTermMood: "steady",
  selectedPet: "cat",
  learningGoal: "",
  emotionSource: null,
};

const StudentContext = createContext<StudentContextValue | null>(null);

export function StudentProvider({ children }: { children: ReactNode }) {
  const [currentEmotion, setCurrentEmotion] = useState(defaultState.currentEmotion);
  const [longTermMood, setLongTermMood] = useState(defaultState.longTermMood);
  const [selectedPet, setSelectedPet] = useState<PetId>(defaultState.selectedPet);
  const [learningGoal, setLearningGoal] = useState(defaultState.learningGoal);
  const [emotionSource, setEmotionSource] = useState<StudentState["emotionSource"]>(null);

  const resetEmotion = useCallback(() => {
    setCurrentEmotion("default");
    setLongTermMood("steady");
    setEmotionSource(null);
  }, []);

  return (
    <StudentContext.Provider
      value={{
        currentEmotion,
        longTermMood,
        selectedPet,
        learningGoal,
        emotionSource,
        setCurrentEmotion,
        setLongTermMood,
        setSelectedPet,
        setLearningGoal,
        setEmotionSource,
        resetEmotion,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudent() {
  const ctx = useContext(StudentContext);
  if (!ctx) throw new Error("useStudent must be used within StudentProvider");
  return ctx;
}
