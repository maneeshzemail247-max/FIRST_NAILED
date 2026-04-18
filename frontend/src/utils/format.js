export const formatINR = (amount) => {
  if (typeof amount !== 'number') return `₹${amount}`;
  return `₹${amount.toLocaleString('en-IN')}`;
};

export const formatDateIN = (dateInput) => {
  if (!dateInput) return '';
  
  // If it's already a string in dd/mm/yyyy just return
  if (typeof dateInput === 'string' && dateInput.includes('/')) {
     const parts = dateInput.split('/');
     if (parts.length === 3 && parts[2].length === 4) return dateInput; 
  }

  const d = new Date(dateInput);
  if (isNaN(d.getTime())) return dateInput; 

  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  
  return `${day}/${month}/${year}`;
};
