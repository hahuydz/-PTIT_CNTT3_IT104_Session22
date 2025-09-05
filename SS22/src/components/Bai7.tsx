import React from 'react'
import Toast from 'react-bootstrap/Toast';

export default function bai7() {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100">
          <Toast>
      <Toast.Header>
        <img src="holder.js/20x20?text=%20" className="rounded me-2" alt="" />
        <strong className="me-auto"> Cảnh Báo</strong>
        <small>11 mins ago</small>
      </Toast.Header>
      <Toast.Body> Lỗi kết nối cảnh báo.</Toast.Body>
    </Toast>
  

      
    </div>
  )
}
