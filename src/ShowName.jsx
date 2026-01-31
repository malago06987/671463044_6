import React from 'react'
import Table from 'react-bootstrap/Table';

function ShowName({ data }) {
  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>#</th>
          <th>ชื่อ</th>
          <th>นามสกุล</th>
          <th>ประเทศ</th>
        </tr>
      </thead>

      <tbody>
        {data.map((item, i) => (
          <tr key={i}>
            <td>{i + 1}</td>
            <td>{item.firstname}</td>
            <td>{item.lastname}</td>
            <td>{item.country}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

export default ShowName;
