import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import tasksService from "../services/tasksService";

// for call api for create task
export const createTask = createAsyncThunk(
  "tasks/createTask",
  async ({ task, id }, thunkAPI) => {
    try {
      const taskData = await tasksService.createTask({ task, id });
      return taskData;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// for call api for get tasks
export const getTasks = createAsyncThunk(
  "tasks/getTasks",
  async (_, thunkAPI) => {
    try {
      const taskData = await tasksService.getTasks();
      return taskData;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// for call api for update task
export const updateTask = createAsyncThunk(
  "tasks/updateTask",
  async ({ name, priority, dueDate, description, id }, thunkAPI) => {
    try {
      const taskData = await tasksService.updateTask({
        name,
        priority,
        dueDate,
        description,
        id,
      });
      return taskData;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// for call api for update task status
export const updateTaskStatus = createAsyncThunk(
  "tasks/updateTaskStatus",
  async ({ status, id }, thunkAPI) => {
    try {
      const taskData = await tasksService.updateTaskStatus({
        status,
        id,
      });
      return taskData;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// for call api for delete task
export const deleteTask = createAsyncThunk(
  "tasks/deleteTask",
  async (id, thunkAPI) => {
    try {
      const taskData = await tasksService.deleteTask(id);
      return taskData;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

//slice handling whols tasks globally
export const tasksSlice = createSlice({
  name: "tasks",
  initialState: {
    tasks: [],
    isLoadingList: false,
    isLoadingCreate: false,
    isLoadingUpdate: false,
    isLoadingDelete: false,
    isLoadingStatus: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createTask.pending, (state) => {
        state.isLoadingCreate = true;
        state.error = null;
      })
      .addCase(createTask.fulfilled, (state, action) => {
        state.isLoadingCreate = false;
        state.tasks = [...state.tasks, action.payload];
      })
      .addCase(createTask.rejected, (state, action) => {
        state.isLoadingCreate = false;
        state.error = action.payload;
      })
      .addCase(getTasks.pending, (state) => {
        state.isLoadingList = true;
        state.error = null;
      })
      .addCase(getTasks.fulfilled, (state, action) => {
        state.isLoadingList = false;
        state.tasks = action.payload;
      })
      .addCase(getTasks.rejected, (state, action) => {
        state.isLoadingList = false;
        state.error = action.payload;
      })
      .addCase(updateTask.pending, (state) => {
        state.isLoadingUpdate = true;
        state.error = null;
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        state.isLoadingUpdate = false;
        if (!action.payload.sameData) {
          state.tasks = state.tasks.map((task) => {
            if (task.id === action.payload.id) {
              return {
                ...task,
                ...action.payload,
              };
            }
            return task;
          });
        }
      })
      .addCase(updateTask.rejected, (state, action) => {
        state.isLoadingUpdate = false;
        state.error = action.payload;
      })
      .addCase(updateTaskStatus.pending, (state) => {
        state.isLoadingStatus = true;
        state.error = null;
      })
      .addCase(updateTaskStatus.fulfilled, (state, action) => {
        state.isLoadingStatus = false;
        if (!action.payload.sameStatus) {
          state.tasks = state.tasks.map((task) => {
            if (task.id === action.payload.id) {
              return {
                ...task,
                ...action.payload,
              };
            }
            return task;
          });
        }
      })
      .addCase(updateTaskStatus.rejected, (state, action) => {
        state.isLoadingStatus = false;
        state.error = action.payload;
      })
      .addCase(deleteTask.pending, (state) => {
        state.isLoadingDelete = true;
        state.error = null;
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.isLoadingDelete = false;
        state.tasks = state.tasks.filter((task) => task.id !== action.payload);
      })
      .addCase(deleteTask.rejected, (state, action) => {
        state.isLoadingDelete = false;
        state.error = action.payload;
      });
  },
});

// export const  {} = tasksSlice.actions;
export default tasksSlice.reducer;
