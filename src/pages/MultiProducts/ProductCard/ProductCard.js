import React from 'react'
import { Col, Row } from 'react-bootstrap'

function ProductCard(props) {
    return (
        <>
            <Row className="align-items-center" id={props.id}>
            <Col md={6}>
                    <div className="left">
                        <h2 className="walletheading__title common-heading">
                            <span className="walletheading__subText d-inline-block">
                                {props.heading}
                            </span>
                            {props.subheading}
                        </h2>
                        <p>{props.description}</p>
                    </div>
                </Col>
                <Col md={6}>
                    <div className="right">
                        <img src={props.img} alt="" />
                    </div>
                </Col>
                
            </Row>
        </>
    )
}

export default ProductCard