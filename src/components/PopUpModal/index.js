import { useState } from "react";
import { Button, Modal } from "react-bootstrap";

const PopUpModal = ({handleClose,show}) => {


  return (
    <>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title></Modal.Title>
        </Modal.Header>
        <Modal.Body>Thanks for Subscribeing our newsletter </Modal.Body>
        <Modal.Footer>
         
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default PopUpModal;
