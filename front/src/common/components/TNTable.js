import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
} from '@tanstack/react-table';
import PropTypes from 'prop-types';
import React from 'react';
import { Button, Table, Row, Col } from 'react-bootstrap';

import { ShimmerTableCol } from '../shimmer';

const initialState = {
  queryPageIndex: 0,
};

const PAGE_CHANGED = 'PAGE_CHANGED';

const reducer = (state, { type, payload }) => {
  switch (type) {
    case PAGE_CHANGED:
      return {
        ...state,
        queryPageIndex: payload,
      };
    default:
      throw new Error(`Unhandled action type: ${type}`);
  }
};

function TNTable({
  columns,
  data,
  paginationData,
  t,
  onSelectPage,
  idName = '',
  pageIndexGet = 0,
  isLoading = false,
}) {
  initialState.queryPageIndex = pageIndexGet;

  const [{ queryPageIndex }, dispatch] = React.useReducer(
    reducer,
    initialState
  );

  const tableInstance = useReactTable({
    columns,
    data,
    initialState: {
      pagination: { pageIndex: queryPageIndex },
    },
    autoResetFilters: false,
    manualPagination: true,
    pageCount: paginationData ? paginationData.last_page : 1,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const {
    getHeaderGroups,
    getRowModel,
    getCanPreviousPage,
    getCanNextPage,
    setPageIndex,
    nextPage,
    previousPage,
    getPageCount,
    getState,
  } = tableInstance;

  const pageIndex = getState().pagination?.pageIndex || 0;
  const rows = getRowModel().rows;
  const firstPageRows = rows ? rows.slice(0, 20) : [];

  React.useEffect(() => {
    if (pageIndex !== undefined) {
      onSelectPage(pageIndex);
      dispatch({ type: PAGE_CHANGED, payload: pageIndex });
    }
  }, [onSelectPage, pageIndex]);

  return (
    <>
      <Table
        responsive
        className="text-center table-sortable booking-list"
        id={idName}
      >
        {/* 🔹 Table Header (Fixed getHeaderProps Error) */}
        <thead className="align-middle">
          {getHeaderGroups().map(headerGroup => {
            return (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(({ column }) => (
                  <th key={column.id}>
                    {flexRender(
                      column.columnDef.header || column.columnDef.Header,
                      column
                    )}
                    <span>
                      {column.getIsSorted()
                        ? column.getIsSorted() === 'desc'
                          ? ' 🔽'
                          : ' 🔼'
                        : ''}
                    </span>
                  </th>
                ))}
              </tr>
            );
          })}
        </thead>

        {/* 🔹 Table Body (Fixed getCellProps and renderCell Errors) */}
        <tbody>
          {isLoading ? (
            Array.from({ length: 2 }).map((_, rowIndex) => (
              <tr key={rowIndex}>
                {columns.map((column, colIndex) => (
                  <td key={colIndex}>
                    <ShimmerTableCol col={1} />
                  </td>
                ))}
              </tr>
            ))
          ) : firstPageRows.length === 0 ? (
            <tr>
              <td colSpan={columns.length}>{t('page.no_data_found_table')}</td>
            </tr>
          ) : (
            firstPageRows.map(row => (
              <tr key={row.id}>
                {row.getVisibleCells().map(cell => (
                  <td key={cell.id}>
                    {flexRender(
                      cell.column.columnDef.cell || cell.column.columnDef.Cell,
                      cell.getContext()
                    )}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </Table>

      <br />
      {/* 🔹 Pagination Controls */}
      <div className="paginationtable">
        <Row className={firstPageRows.length === 0 ? 'd-none' : ''}>
          <Col lg={12} xs={12}>
            <div className="tablepagination">
              <Button
                onClick={() => setPageIndex(0)}
                disabled={!getCanPreviousPage()}
              >
                {'<<'}
              </Button>
              <Button
                onClick={() => previousPage()}
                disabled={!getCanPreviousPage()}
              >
                {'<'}
              </Button>
              <span>
                Page{' '}
                <strong>
                  {pageIndex + 1} of {getPageCount()}
                </strong>
              </span>
              <Button onClick={() => nextPage()} disabled={!getCanNextPage()}>
                {'>'}
              </Button>
              <Button
                onClick={() => setPageIndex(getPageCount() - 1)}
                disabled={!getCanNextPage()}
              >
                {'>>'}
              </Button>
            </div>
          </Col>
        </Row>
      </div>
    </>
  );
}

TNTable.propTypes = {
  columns: PropTypes.array.isRequired,
  data: PropTypes.array.isRequired,
  paginationData: PropTypes.object,
  t: PropTypes.func.isRequired,
  idName: PropTypes.string,
  onSelectPage: PropTypes.func.isRequired,
  pageIndexGet: PropTypes.number,
  isLoading: PropTypes.bool,
};

export default TNTable;
