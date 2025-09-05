import React from 'react'
import Alert from 'react-bootstrap/Alert';

export default function BAi5() {
  return (
    <div>
       <>
      {[
       
       
        'success',
        'danger',
        'warning',
       
      ].map((variant) => (
        <Alert key={variant} variant={variant}>
          Tài khoản đã {variant} !
        </Alert>
      ))}
    </>
    </div>
  )
}
