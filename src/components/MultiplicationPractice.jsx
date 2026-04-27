import { useState } from 'react';
import RangeInput from './RangeInput';
import RandomOperationDisplay from './RandomOperationDisplay';
import { generateRandomOperations } from '../utils/operationGenerator';

function MultiplicationPractice() {
  const [range, setRange] = useState({ from: 1, to: 10, numOperations: 10 });

  const problems = generateRandomOperations(range.from, range.to, range.numOperations, 'multiplication');
  return (
    <div className="w-full">
      <RangeInput onRangeChange={setRange} operation="Multiplication" />
      <RandomOperationDisplay operations={problems} />
    </div>
  );
}

export default MultiplicationPractice;
