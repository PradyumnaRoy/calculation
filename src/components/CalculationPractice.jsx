import { useState } from 'react';
import MultiplicationPractice from './MultiplicationPractice';
import AdditionPractice from './AdditionPractice';
import SubtractionPractice from './SubtractionPractice';
import DivisionPractice from './DivisionPractice';
import ReasoningPractice from './ReasoningPractice';
import Miscellaneous from './Miscellaneous';

function CalculationPractice() {
  const [activeTab, setActiveTab] = useState('miscellaneous');

  const renderContent = () => {
    switch (activeTab) {
      case 'miscellaneous':
        return <Miscellaneous />;
      case 'multiplication':
        return <MultiplicationPractice />;
      case 'addition':
        return <AdditionPractice />;
      case 'subtraction':
        return <SubtractionPractice />;
      case 'division':
        return <DivisionPractice />;
      case 'reasoning':
        return <ReasoningPractice />;
      default:
        return <Miscellaneous />;
    }
  };

  const TabButton = ({ name, label, icon }) => (
    <button
      onClick={() => setActiveTab(name)}
      className={`px-5 py-3 rounded-lg font-semibold transition-all duration-300 ${
        activeTab === name
          ? 'bg-white text-gray-900 shadow-lg'
          : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-md'
      }`}
    >
      {icon} {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-bold text-white text-center mb-8 md:mb-12 drop-shadow-lg">
          📊 Daily Calculation Practice
        </h1>

        <div className="flex flex-wrap gap-3 md:gap-4 mb-8 justify-center">
          <TabButton name="miscellaneous" label="Miscellaneous" icon="🎯" />
          <TabButton name="multiplication" label="Multiplication" icon="✕" />
          <TabButton name="addition" label="Addition" icon="➕" />
          <TabButton name="subtraction" label="Subtraction" icon="➖" />
          <TabButton name="division" label="Division" icon="➗" />
          <TabButton name="reasoning" label="Reasoning" icon="🧠" />
        </div>

        <div className="bg-gray-800 rounded-xl p-6 md:p-8 shadow-2xl animate-slideIn border border-gray-700">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

export default CalculationPractice;
