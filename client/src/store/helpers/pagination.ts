
export const selectPagination = (sliceName: string) => (state: any) => {
  const slice = state[sliceName] || {};
  return {
    page: slice.page ?? 1,
    perPage: slice.perPage ?? 10,
  };
};
