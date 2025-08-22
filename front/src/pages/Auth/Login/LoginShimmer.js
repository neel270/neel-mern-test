import React from 'react';
import { Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';

import {
  ShimmerButton,
  ShimmerSectionHeader,
  ShimmerThumbnail,
} from 'common/shimmer';
import ShimmerInput from 'common/shimmer/Input';

const LoginShimmer = () => {
  return (
    <div className="background-box">
      <div>
        <div className="brand-logo">
          <ShimmerThumbnail className={'w-50'} center={true} />
        </div>
        <div className="login-heading d-flex justify-content-center">
          <ShimmerSectionHeader center={true} />
        </div>
        <div>
          <Form>
            <Form.Group controlId="formBasicEmail">
              <Form.Label className="field-label"></Form.Label>
              <ShimmerInput />
            </Form.Group>

            <div>
              <Form.Label className="field-label field-label-top"></Form.Label>
              <ShimmerInput />
            </div>
            <div className="link-right">
              <Link to="/forget-password" className="text-black"></Link>
            </div>
            <div className="primary-button d-flex justify-content-center">
              <ShimmerButton size={'md'} className={'text-center'} />
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
};

export { LoginShimmer };
