import React, { useState } from 'react';


const Accordion = () => {
 
  const [activeIndex, setActiveIndex] = useState(null);


  const accordionItems = [
    { title: 'Accordion 1', content: 'This is the body of accordionhhh 1.' },
    { title: 'Accordion 2', content: 'This is the body of accordion 2.' },
    { title: 'Accordion 3', content: 'This is the body of accordion 3.' },
    { title: 'Accordion 4', content: 'This is the body of accordion 4.' },
  ];

 
  const toggleAccordion = (index) => {
   
    if (activeIndex === index) {
      setActiveIndex(null);
      setActiveIndex(index); 
    }
  };

  return (
    
    <div>
      
      {accordionItems.map((item, index) => (
        <div key={index} className="accordion-item">
          <div
            className="accordion-title"
            onClick={() => toggleAccordion(index)}
            style={{
              cursor: 'pointer',
              backgroundColor: '#f0f0f0',
              padding: '10px',
              border: '1px solid #ccc',
              marginBottom: '5px',
            }}
          >
            {item.title}
          </div>
         
          {activeIndex === index && (
            <div
              className="accordion-body"
              style={{
                backgroundColor: '#f9f9f9',
                padding: '10px',
                border: '1px solid #ccc',
                marginBottom: '5px',
              }}
            >
              {item.content}

              <div>
                
                </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Accordion;
