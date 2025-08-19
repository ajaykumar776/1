import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Fetch Company Details
export const getCompanyDetails = createAsyncThunk(
  "company/getCompanyDetails",
  async (userId, { rejectWithValue }) => {
    try {
      const response = await axios.get(`/api/company/${userId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

// Create/Update Company
export const updateCompany = createAsyncThunk(
  "company/updateCompany",
  async (companyData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`/api/company/update`, companyData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

const companySlice = createSlice({
  name: "company",
  initialState: {
    companies: [],
    loading: false,
    error: null,
  },
  reducers: {
    resetCompanyState: (state) => {
      state.companies = [];
      state.loading = false;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCompanyDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCompanyDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.companies = action.payload;
      })
      .addCase(getCompanyDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateCompany.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCompany.fulfilled, (state, action) => {
        state.loading = false;
        // Update the company in state
        const index = state.companies.findIndex(
          (comp) => comp.uuid === action.payload.uuid
        );
        if (index !== -1) {
          state.companies[index] = action.payload;
        } else {
          state.companies.push(action.payload);
        }
      })
      .addCase(updateCompany.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetCompanyState } = companySlice.actions;
export default companySlice.reducer;
