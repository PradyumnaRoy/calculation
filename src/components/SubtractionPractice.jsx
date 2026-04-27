import { useState } from 'react';
import RangeInput from './RangeInput';
import RandomOperationDisplay from './RandomOperationDisplay';
import { generateRandomOperations } from '../utils/operationGenerator';

function SubtractionPractice() {
  const [range, setRange] = useState({ from: 1, to: 100, numOperations: 10 });

  const problems = generateRandomOperations(range.from, range.to, range.numOperations, 'subtraction');

  return (
    <div className="w-full">
      <RangeInput onRangeChange={setRange} operation="Subtraction" />
      <RandomOperationDisplay operations={problems}  />
    </div>
  );
}

export default SubtractionPractice;
