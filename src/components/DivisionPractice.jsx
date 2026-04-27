import { useState } from 'react';
import RangeInput from './RangeInput';
import RandomOperationDisplay from './RandomOperationDisplay';
import { generateRandomOperations } from '../utils/operationGenerator';

function DivisionPractice() {
  const [range, setRange] = useState({ from: 1, to: 20, numOperations: 10 });

  const problems = generateRandomOperations(range.from, range.to, range.numOperations, 'division');

  return (
    <div className="w-full">
      <RangeInput onRangeChange={setRange} operation="Division" />
      <RandomOperationDisplay operations={problems}  />
    </div>
  );
}

export default DivisionPractice;
