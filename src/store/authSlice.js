import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import authService from "../services/authService";
import fileService from "../services/fileuploadServices";

// for api calling for register user account
export const registerUserAcc = createAsyncThunk(
  "registerUserAcc",
  async ({ email, password, name }, thunkAPI) => {
    try {
      const userCredentials = await authService.createAccount({
        email,
        password,
        name,
      });
      return userCredentials;
    } catch (error) {
      thunkAPI.rejectWithValue(error.message);
    }
  }
);

// for api calling for login to user account
export const loginToUserAcc = createAsyncThunk(
  "loginToUserAcc",
  async ({ email, password }, thunkAPI) => {
    try {
      const userCredentials = await authService.loginToAccount({
        email,
        password,
      });

      return userCredentials;
    } catch (error) {
      thunkAPI.rejectWithValue(error.message);
    }
  }
);

// for api calling for user details if user exists
export const checkUserExist = createAsyncThunk(
  "checkUserExist",
  async (_, thunkAPI) => {
    try {
      const userCredentials = await authService.currentUser();
      return userCredentials;
    } catch (error) {
      thunkAPI.rejectWithValue(error.message);
    }
  }
);

// for api calling for user details id user exists
export const logoutToUser = createAsyncThunk(
  "logoutToUser",
  async (
    { setLogoutNotShow, logoutModal, error, isLogoutLoading },
    thunkAPI
  ) => {
    try {
      const userCredentials = await authService.logoutUser();
      if (!isLogoutLoading && !error && logoutModal) {
        logoutModal.hide();
        setLogoutNotShow();
        return userCredentials;
      }
    } catch (error) {
      thunkAPI.rejectWithValue(error.message);
    }
  }
);

// for api calling to update user password
export const updatePassword = createAsyncThunk(
  "data/updatePassword",
  async (data, thunkAPI) => {
    try {
      const updatedPassword = await authService.updatePassword(data);
      return updatedPassword;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
// for api calling to update user name and email
export const updateNameAndEmail = createAsyncThunk(
  "data/updateNameAndEmail",
  async (data, thunkAPI) => {
    try {
      const updatedNameAndEmail = await authService.updateNameAndEmail(data);
      return updatedNameAndEmail;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// for uploading file
export const uploadFile = createAsyncThunk(
  "data/uploadFile",
  async ({ file, onSuccessClose }, thunkAPI) => {
    try {
      const fileData = await fileService.createFile(file);
      return { fileData, onSuccessClose };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
// for updating file
export const updateFile = createAsyncThunk(
  "data/updateFile",
  async ({ file, onSuccessClose }, thunkAPI) => {
    try {
      const fileData = await fileService.updateTheFile(file);
      return { fileData, onSuccessClose };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const AuthSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    isLoading: true,
    isLogoutLoading: false,
    isLoginLoading: false,
    isSignupLoading: false,
    isUploading: false,
    isUpdatingFile: false,
    isUpdatingNameAndEmail: false,
    isUpdatingPassword: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(registerUserAcc.pending, (state) => {
        state.user = null;
        state.isSignupLoading = true;
        state.error = null;
      })
      .addCase(registerUserAcc.fulfilled, (state, action) => {
        state.isSignupLoading = false;
        state.user = action.payload;
      })
      .addCase(registerUserAcc.rejected, (state, action) => {
        state.isSignupLoading = false;
        state.error = action.payload;
      })
      .addCase(loginToUserAcc.pending, (state) => {
        state.user = null;
        state.isLoginLoading = true;
        state.error = null;
      })
      .addCase(loginToUserAcc.fulfilled, (state, action) => {
        state.isLoginLoading = false;
        state.user = action.payload;
      })
      .addCase(loginToUserAcc.rejected, (state, action) => {
        state.isLoginLoading = false;
        state.error = action.payload;
      })
      .addCase(checkUserExist.pending, (state) => {
        state.user = null;
        state.isLoading = true;
        state.error = null;
      })
      .addCase(checkUserExist.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isLoading = false;
      })
      .addCase(checkUserExist.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(logoutToUser.pending, (state) => {
        state.user = null;
        state.isLogoutLoading = true;
        state.error = null;
      })
      .addCase(logoutToUser.fulfilled, (state, action) => {
        state.isLogoutLoading = false;
        state.user = action.payload.logout && null;
      })
      .addCase(logoutToUser.rejected, (state, action) => {
        state.isLogoutLoading = false;
        state.error = action.payload;
      })
      .addCase(uploadFile.pending, (state) => {
        state.isUploading = true;
        state.error = null;
      })
      .addCase(uploadFile.fulfilled, (state, action) => {
        state.isUploading = false;
        state.user = {
          ...state.user,
          photoUrl: action.payload.fileData,
        };
        action.payload.onSuccessClose();
      })
      .addCase(uploadFile.rejected, (state, action) => {
        state.isUploading = false;
        state.error = action.payload;
      })
      .addCase(updateFile.pending, (state) => {
        state.isUpdatingFile = true;
        state.error = null;
      })
      .addCase(updateFile.fulfilled, (state, action) => {
        state.isUpdatingFile = false;
        state.user = {
          ...state.user,
          photoUrl: action.payload.fileData,
        };
        action.payload.onSuccessClose();
      })
      .addCase(updateFile.rejected, (state, action) => {
        state.isUpdatingFile = false;
        state.error = action.payload;
      })
      .addCase(updateNameAndEmail.pending, (state) => {
        state.isUpdatingNameAndEmail = true;
        state.error = null;
      })
      .addCase(updateNameAndEmail.fulfilled, (state, action) => {
        state.isUpdatingNameAndEmail = false;
        state.user = {
          ...state.user,
          name: action.payload.name,
          email: action.payload.email,
        };
      })
      .addCase(updateNameAndEmail.rejected, (state, action) => {
        state.isUpdatingNameAndEmail = false;
        state.error = action.payload;
      })
      .addCase(updatePassword.pending, (state) => {
        state.isUpdatingPassword = true;
        state.error = null;
      })
      .addCase(updatePassword.fulfilled, (state) => {
        state.isUpdatingPassword = false;
      })
      .addCase(updatePassword.rejected, (state, action) => {
        state.isUpdatingPassword = false;
        state.error = action.payload;
      });
  },
});

// export const {} = AuthSlice.actions;
export default AuthSlice.reducer;
