import { createPaginatedThunk } from '../../helpers/genaricThunk';
import { 
  CONTACT_SLICE_NAME,
  GET_CONTACTS_EDPOINT
} from '../../../constants/contacts';

/**
 * Create thunk for getting contacts
 * @param {string} sliceName - name of the slice
 * @param {string} endpoint - endpoint for the api call
 * @returns {function} thunk
 */
export const getContacts = createPaginatedThunk(CONTACT_SLICE_NAME, GET_CONTACTS_EDPOINT);
