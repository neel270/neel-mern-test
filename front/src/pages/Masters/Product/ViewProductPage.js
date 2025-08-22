import React from 'react';
import { Button, Card, Col, Container, Row } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';

import { useViewProduct } from 'hooks';

const ViewProductPage = () => {
  const navigate = useNavigate();
  const { product_id } = useParams();

  const { data: productData, isLoading } = useViewProduct(product_id);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!productData?.data) {
    return <div>Product not found</div>;
  }

  const product = productData.data;

  return (
    <Container fluid>
      <Row>
        <Col>
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h4>Product Details</h4>
              <div className="d-flex gap-2">
                <Button
                  variant="warning"
                  onClick={() => navigate(`/products/edit/${product_id}`)}
                >
                  Edit Product
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => navigate('/products/list')}
                >
                  Back to List
                </Button>
              </div>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={6}>
                  <div className="mb-3">
                    <strong>Product Name:</strong>
                    <p className="mt-1">{product.name}</p>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="mb-3">
                    <strong>Category:</strong>
                    <p className="mt-1">{product.category}</p>
                  </div>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <div className="mb-3">
                    <strong>Price:</strong>
                    <p className="mt-1">${product.price}</p>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="mb-3">
                    <strong>Stock:</strong>
                    <p className="mt-1">{product.stock} units</p>
                  </div>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <div className="mb-3">
                    <strong>Status:</strong>
                    <p className="mt-1">
                      <span
                        className={`badge ${
                          product.status === 'active'
                            ? 'bg-success'
                            : 'bg-secondary'
                        }`}
                      >
                        {product.status}
                      </span>
                    </p>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="mb-3">
                    <strong>Created At:</strong>
                    <p className="mt-1">
                      {new Date(product.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </Col>
              </Row>

              <div className="mb-3">
                <strong>Description:</strong>
                <p className="mt-1">{product.description}</p>
              </div>

              {product.updated_at && (
                <div className="mb-3">
                  <strong>Last Updated:</strong>
                  <p className="mt-1">
                    {new Date(product.updated_at).toLocaleDateString()}
                  </p>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ViewProductPage;
