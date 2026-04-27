import { useState } from 'react';
import RangeInput from './RangeInput';
import RandomOperationDisplay from './RandomOperationDisplay';
import { generateRandomOperations } from '../utils/operationGenerator';

function AdditionPractice() {
  const [range, setRange] = useState({ from: 1, to: 50, numOperations: 10 });

  const problems = generateRandomOperations(range.from, range.to, range.numOperations, 'addition');

  return (
    <div className="w-full">
      <RangeInput onRangeChange={setRange} operation="Addition" />
      <RandomOperationDisplay operations={problems}  />
    </div>
  );
}

export default AdditionPractice;
