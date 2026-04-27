// Utility functions for generating random operations

export const generateRandomNumber = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const generateRandomOperations = (from, to, count, operationType) => {
  const operations = [];
  
  for (let i = 0; i < count; i++) {
    const num1 = generateRandomNumber(from, to);
    const num2 = generateRandomNumber(from, to);
    
    let answer;
    switch (operationType) {
      case 'addition':
        answer = num1 + num2;
        break;
      case 'subtraction':
        answer = Math.max(num1, num2) - Math.min(num1, num2);
        break;
      case 'multiplication':
        answer = num1 * num2;
        break;
      case 'division':
        if (num2 === 0) {
          return generateRandomOperations(from, to, count, operationType);
        }
        answer = num1;
        break;
      default:
        answer = 0;
    }
    
    operations.push({
      id: `${i}-${num1}-${num2}`,
      num1: operationType === 'subtraction' ? Math.max(num1, num2) : (operationType === 'division' ? num1 * num2 : num1),
      num2: operationType === 'subtraction' ? Math.min(num1, num2) : (operationType === 'division' ? num2 : num2),
      operation: operationType,
      answer,
    });
  }
  
  return operations;
};
