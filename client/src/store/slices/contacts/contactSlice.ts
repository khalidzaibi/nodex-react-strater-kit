import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ContactState } from './contactTypes';
import { getContacts } from './contactThunks';
import { CONTACT_SLICE_NAME } from '../../../constants/contacts';
import { CONTACT_COLUMNS } from '../../../components/contacts/Columns';


const initialState: ContactState = {
  loading: false,
  errors: null,
  message: null,
  contacts: [],

  page: 1,
  perPage: 10, // default perPage
  total: 0,
  createDrawer: false,
  viewDrawer: false,
  viewDetail: null,
  visibleColumns: CONTACT_COLUMNS.map(col => col.key)
};

const contactSlice = createSlice({
  name: CONTACT_SLICE_NAME,
  initialState,
  reducers: {
    setViewDetail(state, action) {
      state.viewDetail = action.payload.data;
      state.viewDrawer = action.payload.status;
    },
    setVisibleColumns: (state, action: PayloadAction<string[]>) => {
      state.visibleColumns = action.payload;
    },
    setCreateDrawer(state, action) { 
      state.createDrawer = action.payload; 
    },  
   setPage(state, action) {
      state.page = action.payload;
    },
    setPerPage(state, action) {
      state.perPage = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getContacts.pending, (state) => { 
        state.loading = true; 
      }).addCase(getContacts.fulfilled, (state, action) => {
        state.loading = false;
        state.contacts = action.payload?.data;
        state.total = action.payload.data?.total;
      }).addCase(getContacts.rejected, (state) => { state.loading = false; });
      
  },
});

export const {
  setViewDetail, 
  setVisibleColumns,
  setCreateDrawer, 
  setPage, 
  setPerPage
} = contactSlice.actions;
export default contactSlice.reducer;
