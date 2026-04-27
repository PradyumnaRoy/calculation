import { useState, useRef } from 'react';
import { Download } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { generateRandomOperations } from '../utils/operationGenerator';

const getOperationSymbol = (operation) => {
  switch (operation) {
    case 'addition':
      return '+';
    case 'subtraction':
      return '−';
    case 'multiplication':
      return '×';
    case 'division':
      return '÷';
    default:
      return '';
  }
};

function Miscellaneous() {
  const [ranges, setRanges] = useState({
    addition: { from: 1, to: 50, numOperations: 5 },
    subtraction: { from: 1, to: 50, numOperations: 5 },
    multiplication: { from: 1, to: 50, numOperations: 5 },
    division: { from: 1, to: 50, numOperations: 5 },
  });

  const [numberToCharAnswers, setNumberToCharAnswers] = useState({});
  const [charToNumberAnswers, setCharToNumberAnswers] = useState({});
  const [letterToOppositeAnswers, setLetterToOppositeAnswers] = useState({});

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  
  const createAlphabetMap = () => {
    const map = {};
    alphabet.forEach((char, idx) => {
      map[idx + 1] = char;
    });
    return map;
  };

  const createOppositeLetterMap = () => {
    const map = {};
    alphabet.forEach((char, idx) => {
      map[char] = alphabet[25 - idx];
    });
    return map;
  };

  const alphabetMap = createAlphabetMap();
  const oppositeMap = createOppositeLetterMap();

  const generateNumberToCharProblems = () => {
    const problems = [];
    for (let i = 1; i <= 26; i++) {
      problems.push({ id: `n2c-${i}`, number: i, correct: alphabetMap[i] });
    }
    return problems.sort(() => Math.random() - 0.5);
  };

  const generateCharToNumberProblems = () => {
    const problems = [];
    alphabet.forEach((char, idx) => {
      problems.push({ id: `c2n-${char}`, char, correct: idx + 1 });
    });
    return problems.sort(() => Math.random() - 0.5);
  };

  const generateOppositeLetterProblems = () => {
    const problems = [];
    alphabet.forEach((char) => {
      problems.push({ id: `l2o-${char}`, char, correct: oppositeMap[char] });
    });
    return problems.sort(() => Math.random() - 0.5);
  };

  const numberToCharProblems = generateNumberToCharProblems();
  const charToNumberProblems = generateCharToNumberProblems();
  const oppositeLetterProblems = generateOppositeLetterProblems();

  const handleRangeChange = (operation, field, value) => {
    setRanges((prev) => ({
      ...prev,
      [operation]: {
        ...prev[operation],
        [field]: parseInt(value) || 0,
      },
    }));
  };

  const generateProblems = (operation) => {
    return generateRandomOperations(ranges[operation].from, ranges[operation].to, ranges[operation].numOperations, operation);
  };

  const additionProblems = generateProblems('addition');
  const subtractionProblems = generateProblems('subtraction');
  const multiplicationProblems = generateProblems('multiplication');
  const divisionProblems = generateProblems('division');

  const contentRef = useRef(null);

  const handleDownloadPDF = async () => {
    if (!contentRef.current) return;

    try {
      const element = contentRef.current;
      const canvas = await html2canvas(element, { 
        scale: 1,
        useCORS: true,
        allowTaint: true 
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const imgWidth = 210;
      const pageHeight = 297;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save('miscellaneous-practice.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-8">🎯 Miscellaneous Practice</h2>

      <div className="mb-8 flex justify-end gap-4">
        <button
          onClick={handleDownloadPDF}
          className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg font-semibold hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-md hover:shadow-lg flex items-center gap-2"
        >
          <Download className="w-5 h-5" />
          Download PDF
        </button>
      </div>

      <div ref={contentRef} className="p-6 bg-gray-900 rounded-lg">

      {/* Addition Section */}
      <div className="mb-12" id="misc-addition">
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 mb-6 p-4 bg-gradient-to-r from-blue-900/50 to-blue-800/50 rounded-lg flex-wrap items-end border border-blue-700">
          <div className="flex flex-col gap-2">
            <label htmlFor="add-from" className="font-semibold text-gray-200">Addition - From:</label>
            <input
              id="add-from"
              type="number"
              value={ranges.addition.from}
              onChange={(e) => handleRangeChange('addition', 'from', e.target.value)}
              min="0"
              max="1000"
              className="px-4 py-2 border-2 border-blue-600 rounded-lg focus:outline-none focus:border-blue-500 bg-gray-900 text-white transition-all min-w-20"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="add-to" className="font-semibold text-gray-200">To:</label>
            <input
              id="add-to"
              type="number"
              value={ranges.addition.to}
              onChange={(e) => handleRangeChange('addition', 'to', e.target.value)}
              min="0"
              max="1000"
              className="px-4 py-2 border-2 border-blue-600 rounded-lg focus:outline-none focus:border-blue-500 bg-gray-900 text-white transition-all min-w-20"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="add-ops" className="font-semibold text-gray-200">Operations:</label>
            <input
              id="add-ops"
              type="number"
              value={ranges.addition.numOperations}
              onChange={(e) => handleRangeChange('addition', 'numOperations', e.target.value)}
              min="1"
              max="100"
              className="px-4 py-2 border-2 border-blue-600 rounded-lg focus:outline-none focus:border-blue-500 bg-gray-900 text-white transition-all min-w-20"
            />
          </div>
        </div>

        <h3 className="text-2xl font-bold text-blue-400 mb-4 flex items-center gap-2">
          + Addition Questions
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
          {additionProblems.map((op, idx) => (
            <div key={op.id} className="flex items-center justify-center gap-2 p-3 bg-gray-900 border-2 border-blue-600 rounded-lg text-sm">
              <span className="font-bold text-white">{idx + 1}.</span>
              <span className="font-semibold text-white">{op.num1}</span>
              <span className="font-semibold text-blue-400">+</span>
              <span className="font-semibold text-white">{op.num2}</span>
              <span className="text-white">=</span>
              <span className="font-bold text-blue-400">___</span>
            </div>
          ))}
        </div>

        <h3 className="text-xl font-bold text-blue-300 mb-4">Addition Answers</h3>
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-12">
          {additionProblems.map((op, idx) => (
            <div key={`ans-${op.id}`} className="flex flex-col items-center gap-2 p-3 bg-gray-900 border-2 border-blue-600 rounded-lg">
              <span className="text-xs font-bold text-gray-500">{idx + 1}.</span>
              <span className="text-lg font-bold text-white bg-blue-600 px-3 py-1 rounded min-w-12 text-center">{op.answer}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Subtraction Section */}
      <div className="mb-12" id="misc-subtraction">
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 mb-6 p-4 bg-gradient-to-r from-green-900/50 to-green-800/50 rounded-lg flex-wrap items-end">
          <div className="flex flex-col gap-2">
            <label htmlFor="sub-from" className="font-semibold text-gray-200">Subtraction - From:</label>
            <input
              id="sub-from"
              type="number"
              value={ranges.subtraction.from}
              onChange={(e) => handleRangeChange('subtraction', 'from', e.target.value)}
              min="0"
              max="1000"
              className="px-4 py-2 border-2 border-green-600 rounded-lg focus:outline-none focus:border-green-500 transition-all min-w-20"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="sub-to" className="font-semibold text-gray-200">To:</label>
            <input
              id="sub-to"
              type="number"
              value={ranges.subtraction.to}
              onChange={(e) => handleRangeChange('subtraction', 'to', e.target.value)}
              min="0"
              max="1000"
              className="px-4 py-2 border-2 border-green-600 rounded-lg focus:outline-none focus:border-green-500 transition-all min-w-20"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="sub-ops" className="font-semibold text-gray-200">Operations:</label>
            <input
              id="sub-ops"
              type="number"
              value={ranges.subtraction.numOperations}
              onChange={(e) => handleRangeChange('subtraction', 'numOperations', e.target.value)}
              min="1"
              max="100"
              className="px-4 py-2 border-2 border-green-600 rounded-lg focus:outline-none focus:border-green-500 transition-all min-w-20"
            />
          </div>
        </div>

        <h3 className="text-2xl font-bold text-green-400 mb-4 flex items-center gap-2">
          − Subtraction Questions
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
          {subtractionProblems.map((op, idx) => (
            <div key={op.id} className="flex items-center justify-center gap-2 p-3 bg-gray-900 border-2 border-green-600 rounded-lg text-sm">
              <span className="font-bold text-white">{idx + 1}.</span>
              <span className="font-semibold text-white">{op.num1}</span>
              <span className="font-semibold text-green-400">−</span>
              <span className="font-semibold text-white">{op.num2}</span>
              <span className="text-white">=</span>
              <span className="font-bold text-green-300">___</span>
            </div>
          ))}
        </div>

        <h3 className="text-xl font-bold text-green-300 mb-4">Subtraction Answers</h3>
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-12">
          {subtractionProblems.map((op, idx) => (
            <div key={`ans-${op.id}`} className="flex flex-col items-center gap-2 p-3 bg-white border-2 border-green-600 rounded-lg">
              <span className="text-xs font-bold text-gray-600">{idx + 1}.</span>
              <span className="text-lg font-bold text-white bg-green-600 px-3 py-1 rounded min-w-12 text-center">{op.answer}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Multiplication Section */}
      <div className="mb-12" id="misc-multiplication">
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 mb-6 p-4 bg-gradient-to-r from-purple-900/50 to-purple-800/50 rounded-lg flex-wrap items-end">
          <div className="flex flex-col gap-2">
            <label htmlFor="mul-from" className="font-semibold text-gray-200">Multiplication - From:</label>
            <input
              id="mul-from"
              type="number"
              value={ranges.multiplication.from}
              onChange={(e) => handleRangeChange('multiplication', 'from', e.target.value)}
              min="0"
              max="1000"
              className="px-4 py-2 border-2 border-purple-600 rounded-lg focus:outline-none focus:border-purple-500 transition-all min-w-20"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="mul-to" className="font-semibold text-gray-200">To:</label>
            <input
              id="mul-to"
              type="number"
              value={ranges.multiplication.to}
              onChange={(e) => handleRangeChange('multiplication', 'to', e.target.value)}
              min="0"
              max="1000"
              className="px-4 py-2 border-2 border-purple-600 rounded-lg focus:outline-none focus:border-purple-500 transition-all min-w-20"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="mul-ops" className="font-semibold text-gray-200">Operations:</label>
            <input
              id="mul-ops"
              type="number"
              value={ranges.multiplication.numOperations}
              onChange={(e) => handleRangeChange('multiplication', 'numOperations', e.target.value)}
              min="1"
              max="100"
              className="px-4 py-2 border-2 border-purple-600 rounded-lg focus:outline-none focus:border-purple-500 transition-all min-w-20"
            />
          </div>
        </div>

        <h3 className="text-2xl font-bold text-purple-400 mb-4 flex items-center gap-2">
          × Multiplication Questions
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
          {multiplicationProblems.map((op, idx) => (
            <div key={op.id} className="flex items-center justify-center gap-2 p-3 bg-gray-900 border-2 border-purple-600 rounded-lg text-sm">
              <span className="font-bold text-white">{idx + 1}.</span>
              <span className="font-semibold text-white">{op.num1}</span>
              <span className="font-semibold text-purple-400">×</span>
              <span className="font-semibold text-white">{op.num2}</span>
              <span className="text-white">=</span>
              <span className="font-bold text-purple-300">___</span>
            </div>
          ))}
        </div>

        <h3 className="text-xl font-bold text-purple-300 mb-4">Multiplication Answers</h3>
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-12">
          {multiplicationProblems.map((op, idx) => (
            <div key={`ans-${op.id}`} className="flex flex-col items-center gap-2 p-3 bg-white border-2 border-purple-600 rounded-lg">
              <span className="text-xs font-bold text-gray-600">{idx + 1}.</span>
              <span className="text-lg font-bold text-white bg-purple-600 px-3 py-1 rounded min-w-12 text-center">{op.answer}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Division Section */}
      <div className="mb-12" id="misc-division">
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 mb-6 p-4 bg-gradient-to-r from-orange-900/50 to-orange-800/50 rounded-lg flex-wrap items-end">
          <div className="flex flex-col gap-2">
            <label htmlFor="div-from" className="font-semibold text-gray-200">Division - From:</label>
            <input
              id="div-from"
              type="number"
              value={ranges.division.from}
              onChange={(e) => handleRangeChange('division', 'from', e.target.value)}
              min="0"
              max="1000"
              className="px-4 py-2 border-2 border-orange-600 rounded-lg focus:outline-none focus:border-orange-500 transition-all min-w-20"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="div-to" className="font-semibold text-gray-200">To:</label>
            <input
              id="div-to"
              type="number"
              value={ranges.division.to}
              onChange={(e) => handleRangeChange('division', 'to', e.target.value)}
              min="0"
              max="1000"
              className="px-4 py-2 border-2 border-orange-600 rounded-lg focus:outline-none focus:border-orange-500 transition-all min-w-20"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="div-ops" className="font-semibold text-gray-200">Operations:</label>
            <input
              id="div-ops"
              type="number"
              value={ranges.division.numOperations}
              onChange={(e) => handleRangeChange('division', 'numOperations', e.target.value)}
              min="1"
              max="100"
              className="px-4 py-2 border-2 border-orange-600 rounded-lg focus:outline-none focus:border-orange-500 transition-all min-w-20"
            />
          </div>
        </div>

        <h3 className="text-2xl font-bold text-orange-400 mb-4 flex items-center gap-2">
          ÷ Division Questions
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
          {divisionProblems.map((op, idx) => (
            <div key={op.id} className="flex items-center justify-center gap-2 p-3 bg-gray-900 border-2 border-orange-600 rounded-lg text-sm">
              <span className="font-bold text-white">{idx + 1}.</span>
              <span className="font-semibold text-white">{op.num1}</span>
              <span className="font-semibold text-orange-400">÷</span>
              <span className="font-semibold text-white">{op.num2}</span>
              <span className="text-white">=</span>
              <span className="font-bold text-orange-300">___</span>
            </div>
          ))}
        </div>

        <h3 className="text-xl font-bold text-orange-300 mb-4">Division Answers</h3>
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-12">
          {divisionProblems.map((op, idx) => (
            <div key={`ans-${op.id}`} className="flex flex-col items-center gap-2 p-3 bg-white border-2 border-orange-600 rounded-lg">
              <span className="text-xs font-bold text-gray-600">{idx + 1}.</span>
              <span className="text-lg font-bold text-white bg-orange-600 px-3 py-1 rounded min-w-12 text-center">{op.answer}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Number to Letter Section */}
      <div className="mb-12" id="misc-n2c">
        <h3 className="text-2xl font-bold text-indigo-400 mb-4">🔢→🔤 Number to Letter Questions</h3>
        <p className="text-sm text-gray-600 mb-4 p-3 bg-indigo-50 rounded-lg border-l-4 border-indigo-600">
          Write the letter for each number (A=1, B=2, ..., Z=26)
        </p>
         <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-8 gap-3 mb-8">
          {numberToCharProblems.map((problem, idx) => (
            <div key={problem.id} className="flex flex-col items-center gap-2 p-3 bg-gray-900 border-2 border-indigo-600 rounded-lg">
              <span className="text-lg font-bold text-white">{problem.number}</span>
              <span className="text-sm text-indigo-300">=</span>
              <span className="text-base font-bold text-indigo-300">___</span>
            </div>
          ))}
        </div>

        <h3 className="text-xl font-bold text-indigo-300 mb-4">Number to Letter Answers</h3>
        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 mb-12">
          {numberToCharProblems.map((problem, idx) => (
            <div key={`n2c-ans-${problem.id}`} className="flex flex-col items-center gap-2 p-3 bg-white border-2 border-indigo-600 rounded-lg">
              <span className="text-xs font-bold text-gray-600">{problem.number}</span>
              <span className="text-lg font-bold text-white bg-indigo-600 px-3 py-1 rounded min-w-10 text-center">{problem.correct}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Letter to Number Section */}
      <div className="mb-12" id="misc-c2n">
        <h3 className="text-2xl font-bold text-cyan-400 mb-4">🔤→🔢 Letter to Number Questions</h3>
        <p className="text-sm text-gray-600 mb-4 p-3 bg-cyan-50 rounded-lg border-l-4 border-cyan-600">
          Write the number for each letter (A=1, B=2, ..., Z=26)
        </p>
        <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-8 gap-3 mb-8">
          {charToNumberProblems.map((problem, idx) => (
            <div key={problem.id} className="flex flex-col items-center gap-2 p-3 bg-gray-900 border-2 border-cyan-600 rounded-lg">
              <span className="text-lg font-bold text-white">{problem.char}</span>
              <span className="text-sm text-cyan-300">=</span>
              <span className="text-base font-bold text-cyan-300">___</span>
            </div>
          ))}
        </div>

        <h3 className="text-xl font-bold text-cyan-300 mb-4">Letter to Number Answers</h3>
        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 mb-12">
          {charToNumberProblems.map((problem, idx) => (
            <div key={`c2n-ans-${problem.id}`} className="flex flex-col items-center gap-2 p-3 bg-white border-2 border-cyan-600 rounded-lg">
              <span className="text-xs font-bold text-gray-600">{problem.char}</span>
              <span className="text-lg font-bold text-white bg-cyan-600 px-3 py-1 rounded min-w-10 text-center">{problem.correct}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Opposite Letter Section */}
      <div className="mb-12" id="misc-l2o">
        <h3 className="text-2xl font-bold text-rose-400 mb-4">🔤↔️ Opposite Letter Questions</h3>
        <p className="text-sm text-gray-600 mb-4 p-3 bg-rose-50 rounded-lg border-l-4 border-rose-600">
          Write the opposite letter (A↔Z, B↔Y, etc.)
        </p>
        <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-8 gap-3 mb-8">
          {oppositeLetterProblems.map((problem, idx) => (
            <div key={problem.id} className="flex flex-col items-center gap-2 p-3 bg-gray-900 border-2 border-rose-600 rounded-lg">
              <span className="text-lg font-bold text-white">{problem.char}</span>
              <span className="text-sm text-rose-300">↔</span>
              <span className="text-base font-bold text-rose-300">___</span>
            </div>
          ))}
        </div>

        <h3 className="text-xl font-bold text-rose-300 mb-4">Opposite Letter Answers</h3>
        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 mb-12">
          {oppositeLetterProblems.map((problem, idx) => (
            <div key={`l2o-ans-${problem.id}`} className="flex flex-col items-center gap-2 p-3 bg-white border-2 border-rose-600 rounded-lg">
              <span className="text-xs font-bold text-gray-600">{problem.char}</span>
              <span className="text-lg font-bold text-white bg-rose-600 px-3 py-1 rounded min-w-10 text-center">{problem.correct}</span>
            </div>
          ))}
        </div>
      </div>
      </div>

      <style>{`
        @media print {
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            color-adjust: exact !important;
          }
          html, body {
            background: #1a1a2e !important;
            color: #ffffff !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          /* Hide non-printable elements */
          .flex.justify-end {
            display: none !important;
          }
          .flex.flex-col.md\\:flex-row {
            display: none !important;
          }
          /* Preserve sections */
          #misc-addition,
          #misc-subtraction,
          #misc-multiplication,
          #misc-division,
          #misc-n2c,
          #misc-c2n,
          #misc-l2o {
            page-break-inside: avoid;
            margin-bottom: 20px;
          }
          /* Headers */
          h2 {
            color: #ffffff !important;
          }
          h3 {
            color: #ffffff !important;
          }
          /* Addition section */
          #misc-addition .grid > div {
            background: #111827 !important;
            border: 2px solid #2563eb !important;
            color: #ffffff !important;
          }
          #misc-addition .text-blue-600 {
            background: #2563eb !important;
            color: #ffffff !important;
          }
          /* Subtraction section */
          #misc-subtraction .grid > div {
            background: #111827 !important;
            border: 2px solid #16a34a !important;
            color: #ffffff !important;
          }
          #misc-subtraction .bg-white {
            background: #111827 !important;
            border: 2px solid #16a34a !important;
          }
          /* Multiplication section */
          #misc-multiplication .grid > div {
            background: #111827 !important;
            border: 2px solid #9333ea !important;
            color: #ffffff !important;
          }
          #misc-multiplication .bg-white {
            background: #111827 !important;
            border: 2px solid #9333ea !important;
          }
          /* Division section */
          #misc-division .grid > div {
            background: #111827 !important;
            border: 2px solid #ea580c !important;
            color: #ffffff !important;
          }
          #misc-division .bg-white {
            background: #111827 !important;
            border: 2px solid #ea580c !important;
          }
          /* Number to Letter section */
          #misc-n2c .grid > div {
            background: #111827 !important;
            border: 2px solid #4f46e5 !important;
            color: #ffffff !important;
          }
          #misc-n2c .bg-white {
            background: #111827 !important;
            border: 2px solid #4f46e5 !important;
          }
          /* Letter to Number section */
          #misc-c2n .grid > div {
            background: #111827 !important;
            border: 2px solid #0891b2 !important;
            color: #ffffff !important;
          }
          #misc-c2n .bg-white {
            background: #111827 !important;
            border: 2px solid #0891b2 !important;
          }
          /* Opposite Letter section */
          #misc-l2o .grid > div {
            background: #111827 !important;
            border: 2px solid #e11d48 !important;
            color: #ffffff !important;
          }
          #misc-l2o .bg-white {
            background: #111827 !important;
            border: 2px solid #e11d48 !important;
          }
          /* Answer boxes - preserve colors */
          .bg-blue-600 {
            background: #2563eb !important;
            color: #ffffff !important;
          }
          .bg-green-600 {
            background: #16a34a !important;
            color: #ffffff !important;
          }
          .bg-purple-600 {
            background: #9333ea !important;
            color: #ffffff !important;
          }
          .bg-orange-600 {
            background: #ea580c !important;
            color: #ffffff !important;
          }
          .bg-indigo-600 {
            background: #4f46e5 !important;
            color: #ffffff !important;
          }
          .bg-cyan-600 {
            background: #0891b2 !important;
            color: #ffffff !important;
          }
          .bg-rose-600 {
            background: #e11d48 !important;
            color: #ffffff !important;
          }
          /* Text colors */
          .text-white, .text-white {
            color: #ffffff !important;
          }
          .text-gray-200, .text-gray-300 {
            color: #e5e7eb !important;
          }
          /* Operation symbol colors */
          .text-blue-400 {
            color: #60a5fa !important;
          }
          .text-green-400 {
            color: #4ade80 !important;
          }
          .text-purple-400 {
            color: #c084fc !important;
          }
          .text-orange-400 {
            color: #fb923c !important;
          }
          .text-indigo-400, .text-indigo-300 {
            color: #818cf8 !important;
          }
          .text-cyan-400, .text-cyan-300 {
            color: #06b6d4 !important;
          }
          .text-rose-400 {
            color: #fb7185 !important;
          }
          /* SVG colors */
          svg {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            color-adjust: exact !important;
          }
          p {
            color: #c0c0c0 !important;
          }
        }
      `}</style>
    </div>
  );
}

export default Miscellaneous;
