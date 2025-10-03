import { createSlice } from "@reduxjs/toolkit";

const usersSlice = createSlice({
  name: "users",
  initialState: {
    users: [],
    searchTerm: "",
    sortBy: null,
  },
  reducers: {
    setUsers: (state, action) => {
      state.users = action.payload.map(user => ({ ...user, isNew: false }));
    },
    addUser: (state, action) => {
      const newUser = { ...action.payload, id: Date.now(), isNew: true };
      state.users = [newUser, ...state.users];
    },
    updateUser: (state, action) => {
      const { id, updates } = action.payload;
      state.users = state.users.map(user =>
        user.id === id ? { ...user, ...updates } : user
      );
    },
    deleteUser: (state, action) => {
      const id = action.payload;
      state.users = state.users.filter(user => user.id !== id);
    },
    searchUsers: (state, action) => {
      state.searchTerm = action.payload;
    },
    sortUsers: (state, action) => {
      state.sortBy = action.payload;
      state.users = [...state.users].sort((a, b) => {
        if (!state.sortBy) return 0;
        if (state.sortBy === 'name') return a.name.localeCompare(b.name);
        if (state.sortBy === 'email') return a.email.localeCompare(b.email);
        return 0;
      });
    },
  },
});

export const { setUsers, addUser, updateUser, deleteUser, searchUsers, sortUsers } = usersSlice.actions;
export default usersSlice.reducer;