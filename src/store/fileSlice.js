// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import fileService from "../services/fileuploadServices";

// // for uploading file
// export const uploadFile = createAsyncThunk(
//   "data/uploadFile",
//   async (file, thunkAPI) => {
//     try {
//       const fileData = await fileService.createFile(file);
//       return fileData;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(error.message);
//     }
//   }
// );

// export const FileSlice = createSlice({
//   name: "profiePic",
//   initialState: {
//     picSrc: "",
//     isUploading: false,
//     isError: null,
//   },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//     .addCase(uploadFile.pending, (state) => {
//       state.isUploading = true;
//       state.isError = null;
//     })
//     .addCase(uploadFile.fulfilled, (state, action) => {
//       state.isUploading = false;
//       state.picSrc = action.payload;
//     })
//     .addCase(uploadFile.rejected, (state, action) => {
//       state.isUploading = false;
//       state.isError = action.payload;
//     });
//   },
// });

// export default FileSlice.reducer;
