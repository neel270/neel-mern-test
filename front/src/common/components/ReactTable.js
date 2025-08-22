import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
} from '@tanstack/react-table';
import _ from 'lodash';
import PropTypes from 'prop-types';
import React, { forwardRef, useEffect, useRef } from 'react';
import { Button, Col, Form, Row, Table } from 'react-bootstrap';
import { propTypes } from 'react-bootstrap/esm/Image';

import { ShimmerTableCol } from 'common/shimmer';

import { TNButton } from './TNButton';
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
const IndeterminateCheckbox = forwardRef(
  ({ indeterminate, checked, name, ...rest }, ref) => {
    const defaultRef = useRef(checked);
    const resolvedRef = ref || defaultRef;

    useEffect(() => {
      resolvedRef.current.indeterminate = indeterminate;
      resolvedRef.current.checked = checked;
    }, [resolvedRef, indeterminate, checked]);

    return (
      <Form.Check
        type="checkbox"
        ref={resolvedRef}
        checked={checked}
        name={name}
        id={name}
        {...rest}
      />
    );
  }
);
IndeterminateCheckbox.displayName = 'CheckBox';

const ReactTable = ({
  columns,
  data = [],
  paginationData,
  t,
  onSelectPage,
  idName = '',
  pageIndexGet = 0,
  handleCheckboxSelection,
  buttonText,
  isLoading = false,
}) => {
  initialState.queryPageIndex = pageIndexGet;
  const [rowSelection, setRowSelection] = React.useState([]);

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
    enableRowSelection: true, // required
    enableMultiRowSelection: true,
    debugTable: true,
    state: {
      rowSelection,
    },
    onRowSelectionChange: setRowSelection,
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

  // Render the UI for your table
  return (
    <div className="d-flex flex-column">
      <div className="table-add-button filter filter-field-space">
        <TNButton
          loading={false}
          type="button"
          onClick={() => {
            const selectedRows = _.at(rows, Object.keys(rowSelection));
            handleCheckboxSelection(selectedRows);
          }}
        >
          {buttonText}
        </TNButton>
      </div>
      <Table responsive className="text-center table-sortable" id={idName}>
        <thead className="align-middle">
          {getHeaderGroups().map(headerGroup => {
            return (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th key={header.id} colSpan={header.colSpan}>
                    {flexRender(
                      header?.column.columnDef.header,
                      header.getContext()
                    )}
                    <span>
                      {header?.column.getIsSorted()
                        ? header?.column.getIsSorted() === 'desc'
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
          ) : rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length}>{t('page.no_data_found_table')}</td>
            </tr>
          ) : (
            firstPageRows.map(row => (
              <tr key={row.id}>
                {row.getVisibleCells().map(cell => (
                  <td key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </Table>
      <br />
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
                Page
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
    </div>
  );
};
ReactTable.propTypes = {
  columns: PropTypes.any,
  data: PropTypes.any,
  handleCheckboxSelection: PropTypes.any,
  handleCheckboxStateChange: PropTypes.any,
  row: PropTypes.any,
  getToggleAllRowsSelectedProps: PropTypes.any,
  column: PropTypes.any,
  paginationData: PropTypes.any,
  pageIndexGet: PropTypes.any,
  t: PropTypes.func,
  idName: PropTypes.string,
  onSelectPage: PropTypes.func,
  selectedRows: PropTypes.any,
  setSelectedRows: PropTypes.any,
  setSelectOrderType: PropTypes.any,
  orderType: PropTypes.any,
  buttonText: PropTypes.any,
  isLoading: propTypes.bool,
};
IndeterminateCheckbox.propTypes = {
  indeterminate: PropTypes.any,
  checked: PropTypes.any,
  name: PropTypes.any,
};
export { ReactTable, IndeterminateCheckbox };
