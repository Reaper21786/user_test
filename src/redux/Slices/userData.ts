import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface QuestionTime {
  questionId: string;
  timeSpent: number;
  isActive: boolean;
}

type UserDataState = {
  userExamResult: {
    resultData: any;
    questions: any;
    testData: any;
  };
  userLiveExam: {
    questions: any;
    currentQuestion: any;
    answers: any;
    startTime: any;
  };
};

const initialState: UserDataState = {
  userExamResult: {
    resultData: null,
    questions: null,
    testData: null
  },
  userLiveExam: {
    questions: [],
    currentQuestion: 0,
    answers: [],
    startTime: null,
    questionTimes: []
  }
};
const userSlice = createSlice({
  name: "userData",
  initialState,
  reducers: {
    setUserExamResult: (state, action: PayloadAction<{ resultData: any; questions: any; testData: any }>) => {
      state.userExamResult = action.payload;
    },
    setLiveExamQuestions: (state, action: PayloadAction<any>) => {
      state.userLiveExam.questions = action.payload;
    },
    setLiveExamCurrentQuestion: (state, action: PayloadAction<any>) => {
      state.userLiveExam.currentQuestion = action.payload;
    },
    setLiveExamAnswers: (state, action: PayloadAction<any>) => {
      state.userLiveExam.answers = action.payload;
    },
    setLiveExamStartTime: (state, action: PayloadAction<any>) => {
      state.userLiveExam.startTime = action.payload;
    },
    setLiveExamQuestionTimes: (state, action: PayloadAction<QuestionTime[]>) => {
      state.userLiveExam.questionTimes = action.payload;
    },
    updateQuestionTime: (state, action: PayloadAction<{ questionId: string; timeSpent: number }>) => {
      const { questionId, timeSpent } = action.payload;
      const existingIndex = state.userLiveExam.questionTimes.findIndex((qt) => qt.questionId === questionId);

      if (existingIndex !== -1) {
        state.userLiveExam.questionTimes[existingIndex].timeSpent = timeSpent;
      } else {
        state.userLiveExam.questionTimes.push({
          questionId,
          timeSpent,
          isActive: false
        });
      }
    },
    setQuestionActive: (state, action: PayloadAction<string>) => {
      const questionId = action.payload;
      state.userLiveExam.questionTimes = state.userLiveExam.questionTimes.map((qt) => ({
        ...qt,
        isActive: qt.questionId === questionId
      }));
    },
    resetUserData: (state) => {
      state.userExamResult = {
        resultData: null,
        questions: null,
        testData: null
      };
    },
    resetLiveExam: (state) => {
      state.userLiveExam = {
        questions: [],
        currentQuestion: 0,
        answers: [],
        startTime: null,
        questionTimes: []
      };
    }
  }
});
export const {
  setUserExamResult,
  resetUserData,
  setLiveExamQuestions,
  setLiveExamCurrentQuestion,
  setLiveExamAnswers,
  resetLiveExam,
  setLiveExamStartTime,
  setLiveExamQuestionTimes,
  updateQuestionTime,
  setQuestionActive
} = userSlice.actions;
export default userSlice.reducer;
