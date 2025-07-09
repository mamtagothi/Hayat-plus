// src/utils/createEntitySlice.js
import { createSlice } from "@reduxjs/toolkit";

const createEntitySlice = ({
  name,
  fetchThunk,
  createThunk,
  updateThunk,
  deleteThunk,
  initialStateOverrides = {},
  customReducers = {} 
}) => {
  const initialState = {
    items: [],
    status: "idle",
    error: null,
    currentItem: null,
    ...initialStateOverrides,
  };

  return createSlice({
    name,
    initialState,
    reducers: {
      setCurrentItem: (state, action) => {
        state.currentItem = action.payload;
      },
      clearCurrentItem: (state) => {
        state.currentItem = null;
      },
      clearErrors: (state) => {
        state.error = null;
      },
      ...customReducers, // Allow custom reducers to be added
    },
    extraReducers: (builder) => {
      if (fetchThunk) {
        builder
          .addCase(fetchThunk.pending, (state) => {
            state.status = "loading";
          })
          .addCase(fetchThunk.fulfilled, (state, action) => {
            state.status = "succeeded";
            state.items = Array.isArray(action.payload) ? action.payload : [];
            state.error = null;
          })

          .addCase(fetchThunk.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.payload;
          });
      }

      if (createThunk) {
        builder
          .addCase(createThunk.pending, (state) => {
            state.status = "loading";
          })
          .addCase(createThunk.fulfilled, (state, action) => {
            state.status = "succeeded";
            if (!Array.isArray(state.items)) {
              console.warn("state.items is not an array. Resetting to [].");
              state.items = [];
            }
            state.items.push(action.payload);
            console.log("Item created:", action.payload);
            state.currentItem = action.payload; // Set current item to
            state.error = null;
          })

          .addCase(createThunk.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.payload;
          });
      }

      if (updateThunk) {
        builder
          .addCase(updateThunk.pending, (state) => {
            state.status = "loading";
          })
          .addCase(updateThunk.fulfilled, (state, action) => {
            state.status = "succeeded";
            const index = state.items.findIndex(
              (item) => item.id === action.payload.id
            );
            if (index !== -1) {
              state.items[index] = action.payload;
            }
            state.error = null;
          })
          .addCase(updateThunk.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.payload;
          });
      }

      if (deleteThunk) {
        builder
          .addCase(deleteThunk.pending, (state) => {
            state.status = "loading";
          })
          .addCase(deleteThunk.fulfilled, (state, action) => {
            state.status = "succeeded";
            state.items = state.items.filter(
              (item) => item.id !== action.payload
            );
            state.error = null;
          })
          .addCase(deleteThunk.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.payload;
          });
      }
    },
  });
};

export default createEntitySlice;

// src/utils/createAuthSlice.js

const createAuthSlice = ({ name, loginThunk }) => {
  const initialState = {
    user: null,
    access: null,
    refresh: null,
    loading: false,
    error: null,
  };

  const slice = createSlice({
    name,
    initialState,
    reducers: {
      logout: (state) => {
        state.user = null;
        state.access = null;
        state.refresh = null;
        state.error = null;
        state.loading = false;
      },
    },
    extraReducers: (builder) => {
      builder
        .addCase(loginThunk.pending, (state) => {
          state.loading = true;
          state.error = null;
        })
        .addCase(loginThunk.fulfilled, (state, action) => {
          state.loading = false;
          state.user = action.payload.data || null;
          state.access = action.payload.token || null;
          state.refresh = action.payload.refresh || null;
        })
        .addCase(loginThunk.rejected, (state, action) => {
          state.loading = false;
          state.error = action.payload?.detail || "Login failed";
        });
    },
  });

  return slice;
};

export { createAuthSlice };
