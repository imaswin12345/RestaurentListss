import React from 'react';
import Card from 'react-bootstrap/Card';

function RestCard({restaurent}) {
  return (
    <Card 
      style={{ 
        height: '350px',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        border: `1px solid #e0e0e0`,
        borderRadius: '15px',
        overflow: 'hidden',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease'
      }} 
      className='mb-3 p-0' 
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
      }}
    >
      <Card.Img 
        variant="top" 
        src={restaurent.photograph} 
        style={{
          height: '180px',
          objectFit: 'cover',
          width: '100%'
        }}
      />
      <Card.Body 
        style={{
          padding: '1.5rem',
          background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
          height: 'calc(350px - 180px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}
      >
        <div>
          <Card.Title 
            style={{
              fontSize: '1.25rem',
              fontWeight: 'bold',
              color: '#333',
              marginBottom: '0.5rem'
            }}
          >
            {restaurent.name}
          </Card.Title>
          <Card.Text 
            style={{
              fontSize: '0.9rem',
              color: '#666',
              lineHeight: '1.4'
            }}
          >
            {restaurent.neighborhood}
            bulk of the card's content.
          </Card.Text>
        </div>
      </Card.Body>
    </Card>
  );
}

export default RestCard;