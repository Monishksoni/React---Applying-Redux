const toggleAccordion = (index) => {
  if (activeIndex === index) {
    console.log(`Closing Accordion ${index + 1}`);
    setActiveIndex(null);
  } else {
    console.log(`Opening Accordion ${index + 1}`);
    setActiveIndex(index);
  }
};
