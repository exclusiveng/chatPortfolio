import React from 'react';

const AdminPanel = () => {
  const users = [
    { id: 1, name: 'John Doe', email: 'john.doe@example.com', lastActivity: '2 hours ago' },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', lastActivity: '5 hours ago' },
    { id: 3, name: 'Peter Jones', email: 'peter.jones@example.com', lastActivity: '1 day ago' },
    { id: 4, name: 'Sarah Miller', email: 'sarah.miller@example.com', lastActivity: '3 days ago' },
  ];

  const panelStyle = {
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
  };

  const tableContainerStyle = {
    overflowX: 'auto',
  };

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    minWidth: '600px',
  };

  const thStyle = {
    borderBottom: '2px solid #ddd',
    padding: '12px',
    textAlign: 'left',
    backgroundColor: '#f2f2f2',
  };

  const tdStyle = {
    borderBottom: '1px solid #ddd',
    padding: '12px',
  };

  return (
    <div style={panelStyle}>
      <h1 style={{ marginBottom: '20px' }}>Admin Panel</h1>
      <div style={tableContainerStyle}>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Email</th>
              <th style={thStyle}>Last Activity</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td style={tdStyle}>{user.name}</td>
                <td style={tdStyle}>{user.email}</td>
                <td style={tdStyle}>{user.lastActivity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPanel;
