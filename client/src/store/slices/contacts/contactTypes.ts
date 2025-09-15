export type ContactState = {
  errors: any;
  message: any;
  contacts: any[];
  page: number;
  perPage: number;
  total: number;
  loading: boolean;

  createDrawer: boolean;
  viewDrawer: boolean;
  viewDetail: any;
  visibleColumns: string[];
};
