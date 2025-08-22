import React, { useState } from 'react';
import { Button, Card, Col, Container, Row, Table } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

import { TNButton } from 'common/components';
import {
  useListProducts,
  useDeleteProduct,
  useUpdateProductStatus,
} from 'hooks';

const ListProductPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);

  const {
    data: productsData,
    isLoading,
    refetch,
  } = useListProducts({
    page: currentPage,
    limit: pageSize,
  });

  const { mutate: deleteProduct } = useDeleteProduct({
    onSuccess: () => {
      toast.success('Product deleted successfully');
      refetch();
    },
    onError: error => {
      toast.error(error?.response?.data?.message || 'Failed to delete product');
    },
  });

  const { mutate: updateStatus } = useUpdateProductStatus({
    onSuccess: () => {
      toast.success('Product status updated successfully');
      refetch();
    },
    onError: error => {
      toast.error(error?.response?.data?.message || 'Failed to update status');
    },
  });

  const handleDelete = productId => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteProduct({ product_id: productId });
    }
  };

  const handleStatusChange = (productId, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    updateStatus({ product_id: productId, status: newStatus });
  };

  const products = productsData?.data?.products || [];
  const totalPages = productsData?.data?.totalPages || 1;

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <Container fluid>
      <Row>
        <Col>
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h4>Products</h4>
              <Link to="/products/add">
                <Button variant="primary">Add Product</Button>
              </Link>
            </Card.Header>
            <Card.Body>
              <Table responsive striped bordered hover>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Description</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(product => (
                    <tr key={product.id}>
                      <td>{product.name}</td>
                      <td>{product.description}</td>
                      <td>${product.price}</td>
                      <td>
                        <span
                          className={`badge ${
                            product.status === 'active'
                              ? 'bg-success'
                              : 'bg-secondary'
                          }`}
                        >
                          {product.status}
                        </span>
                      </td>
                      <td>
                        <div className="d-flex gap-2">
                          <Link to={`/products/view/${product.id}`}>
                            <Button variant="info" size="sm">
                              View
                            </Button>
                          </Link>
                          <Link to={`/products/edit/${product.id}`}>
                            <Button variant="warning" size="sm">
                              Edit
                            </Button>
                          </Link>
                          <TNButton
                            variant="secondary"
                            size="sm"
                            onClick={() =>
                              handleStatusChange(product.id, product.status)
                            }
                          >
                            {product.status === 'active'
                              ? 'Deactivate'
                              : 'Activate'}
                          </TNButton>
                          <TNButton
                            variant="danger"
                            size="sm"
                            onClick={() => handleDelete(product.id)}
                          >
                            Delete
                          </TNButton>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>

              {/* Pagination */}
              <div className="d-flex justify-content-center mt-3">
                <nav>
                  <ul className="pagination">
                    <li
                      className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}
                    >
                      <button
                        className="page-link"
                        onClick={() => setCurrentPage(currentPage - 1)}
                        disabled={currentPage === 1}
                      >
                        Previous
                      </button>
                    </li>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      page => (
                        <li
                          key={page}
                          className={`page-item ${currentPage === page ? 'active' : ''}`}
                        >
                          <button
                            className="page-link"
                            onClick={() => setCurrentPage(page)}
                          >
                            {page}
                          </button>
                        </li>
                      )
                    )}
                    <li
                      className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}
                    >
                      <button
                        className="page-link"
                        onClick={() => setCurrentPage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                      >
                        Next
                      </button>
                    </li>
                  </ul>
                </nav>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ListProductPage;
