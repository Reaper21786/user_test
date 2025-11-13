import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type UserStatus = "PENDING" | "INCOMPLETE" | "COMPLETED" | "";

type UserState = {
  userLogin: boolean;
  userStatus: UserStatus;
};

const initialState: UserState = {
  userLogin: false,
  userStatus: ""
};
const userPersistSlice = createSlice({
  name: "userPersist",
  initialState,
  reducers: {
    setUserLogin: (state, action: PayloadAction<boolean>) => {
      state.userLogin = action.payload;
    },
    setUserStatus: (state, action: PayloadAction<UserStatus>) => {
      state.userStatus = action.payload;
    },
    resetUser: (state) => {
      Object.assign(state, {
        userLogin: false,
        userStatus: ""
      });
    }
  }
});
export const { setUserLogin, resetUser, setUserStatus } = userPersistSlice.actions;
export default userPersistSlice.reducer;
