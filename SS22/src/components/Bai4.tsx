import React from 'react'
import Dropdown from 'react-bootstrap/Dropdown';

export default function Bai4() {
  return (
    <div>
         <Dropdown>
      <Dropdown.Toggle variant="success" id="dropdown-basic">
        Ha Quang Huy
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item href="#/action-1">Học Tập</Dropdown.Item>
        <Dropdown.Item href="#/action-2">Làm Việc</Dropdown.Item>
        <Dropdown.Item href="#/action-3">Yêu Em Hà</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
      
    </div>
  )
}
