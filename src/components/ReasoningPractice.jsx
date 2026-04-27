import { useState, useRef } from 'react';
import { Download } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

function ReasoningPractice() {
  const [activeSubTab, setActiveSubTab] = useState('number-to-char');
  const [numberToCharAnswers, setNumberToCharAnswers] = useState({});
  const [charToNumberAnswers, setCharToNumberAnswers] = useState({});

  // Create alphabet mapping: A=1, B=2, ..., Z=26
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const createAlphabetMap = () => {
    const map = {};
    alphabet.forEach((char, idx) => {
      map[idx + 1] = char;
    });
    return map;
  };

  // Create opposite/next letter mapping (useful for learning)
  const createOppositeLetterMap = () => {
    const map = {};
    alphabet.forEach((char, idx) => {
      map[char] = alphabet[25 - idx]; // A->Z, B->Y, etc.
    });
    return map;
  };

  const alphabetMap = createAlphabetMap();
  const oppositeMap = createOppositeLetterMap();

  // Generate random number-to-char problems (1-26)
  const generateNumberToCharProblems = () => {
    const problems = [];
    for (let i = 1; i <= 26; i++) {
      problems.push({ id: `n2c-${i}`, number: i, correct: alphabetMap[i] });
    }
    return problems.sort(() => Math.random() - 0.5);
  };

  // Generate random char-to-opposite problems
  const generateCharToOppositeProblems = () => {
    const problems = [];
    alphabet.forEach((char) => {
      problems.push({ id: `c2o-${char}`, char, correct: oppositeMap[char] });
    });
    return problems.sort(() => Math.random() - 0.5);
  };

  const numberToCharProblems = generateNumberToCharProblems();
  const charToOppositeProblems = generateCharToOppositeProblems();

  const handleNumberToCharChange = (id, value) => {
    setNumberToCharAnswers((prev) => ({
      ...prev,
      [id]: value.toUpperCase(),
    }));
  };

  const handleCharToOppositeChange = (id, value) => {
    setCharToNumberAnswers((prev) => ({
      ...prev,
      [id]: value.toUpperCase(),
    }));
  };

  const getNumberToCharClass = (id) => {
    if (!numberToCharAnswers[id]) return 'border-gray-300';
    const problem = numberToCharProblems.find(p => p.id === id);
    const correct = numberToCharAnswers[id] === problem.correct;
    return correct ? 'border-green-500 bg-green-50 text-green-700' : 'border-red-500 bg-red-50 text-red-700';
  };

  const getCharToOppositeClass = (id) => {
    if (!charToNumberAnswers[id]) return 'border-gray-300';
    const problem = charToOppositeProblems.find(p => p.id === id);
    const correct = charToNumberAnswers[id] === problem.correct;
    return correct ? 'border-green-500 bg-green-50 text-green-700' : 'border-red-500 bg-red-50 text-red-700';
  };

  const numberToCharRef = useRef(null);
  const charToOppositeRef = useRef(null);
  const mixRef = useRef(null);

  const handleDownloadPDF = async (ref, filename) => {
    if (!ref.current) return;

    try {
      const element = ref.current;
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

      pdf.save(filename);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-8">🧠 Reasoning Practice</h2>

      <div className="flex flex-wrap gap-4 justify-center mb-8">
        <button
          onClick={() => setActiveSubTab('number-to-char')}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            activeSubTab === 'number-to-char'
              ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
              : 'border-2 border-primary bg-white text-primary hover:bg-blue-50'
          }`}
        >
          🔢→🔤 Number to Letter
        </button>
        <button
          onClick={() => setActiveSubTab('char-to-opposite')}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            activeSubTab === 'char-to-opposite'
              ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
              : 'border-2 border-primary bg-white text-primary hover:bg-blue-50'
          }`}
        >
          🔤↔️ Opposite Letter
        </button>
        <button
          onClick={() => setActiveSubTab('mix')}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            activeSubTab === 'mix'
              ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
              : 'border-2 border-primary bg-white text-primary hover:bg-blue-50'
          }`}
        >
          🎯 Mix (All 5)
        </button>
      </div>

      <div className="bg-white rounded-lg p-6 md:p-8 shadow-md">
        {activeSubTab === 'number-to-char' ? (
          <div ref={numberToCharRef} id="number-to-char-section">
            <div className="mb-8 flex justify-end gap-4">
              <button
                onClick={() => handleDownloadPDF(numberToCharRef, 'number-to-letter.pdf')}
                className="px-6 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-md hover:shadow-lg flex items-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download PDF
              </button>
            </div>
            <p className="text-center text-gray-700 text-lg mb-8 p-4 bg-blue-50 border-l-4 border-primary rounded">
              Write the letter that corresponds to each number (A=1, B=2, ..., Z=26)
            </p>
            <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-8 gap-4">
              {numberToCharProblems.map((problem) => (
                <div key={problem.id} className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-lg shadow-sm hover:shadow-md hover:-translate-y-1 transition-all">
                  <div className="text-xl font-bold text-primary text-center mb-3">{problem.number}</div>
                  <input
                    type="text"
                    maxLength="1"
                    className={`w-full px-2 py-2 border-2 rounded-lg text-center font-bold text-lg transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 ${getNumberToCharClass(problem.id)}`}
                    value={numberToCharAnswers[problem.id] || ''}
                    onChange={(e) => handleNumberToCharChange(problem.id, e.target.value)}
                  />
                </div>
              ))}
            </div>
            <style>{`
              @media print {
                #number-to-char-section .mb-8 {
                  display: none;
                }
              }
            `}</style>
          </div>
        ) : activeSubTab === 'char-to-opposite' ? (
          <div ref={charToOppositeRef} id="char-to-opposite-section">
            <div className="mb-8 flex justify-end gap-4">
              <button
                onClick={() => handleDownloadPDF(charToOppositeRef, 'opposite-letter.pdf')}
                className="px-6 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-md hover:shadow-lg flex items-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download PDF
              </button>
            </div>
            <p className="text-center text-gray-700 text-lg mb-8 p-4 bg-blue-50 border-l-4 border-primary rounded">
              Write the opposite letter (A↔Z, B↔Y, etc.)
            </p>
            <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-8 gap-4">
              {charToOppositeProblems.map((problem) => (
                <div key={problem.id} className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-lg shadow-sm hover:shadow-md hover:-translate-y-1 transition-all">
                  <div className="text-xl font-bold text-primary text-center mb-3">{problem.char}</div>
                  <input
                    type="text"
                    maxLength="1"
                    className={`w-full px-2 py-2 border-2 rounded-lg text-center font-bold text-lg transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 ${getCharToOppositeClass(problem.id)}`}
                    value={charToNumberAnswers[problem.id] || ''}
                    onChange={(e) => handleCharToOppositeChange(problem.id, e.target.value)}
                  />
                </div>
              ))}
            </div>
            <style>{`
              @media print {
                #char-to-opposite-section .mb-8 {
                  display: none;
                }
              }
            `}</style>
          </div>
        ) : (
          <div ref={mixRef} id="mix-section">
            <div className="mb-8 flex justify-end gap-4">
              <button
                onClick={() => handleDownloadPDF(mixRef, 'reasoning-practice-mix.pdf')}
                className="px-6 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-md hover:shadow-lg flex items-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download PDF
              </button>
            </div>
            <p className="text-center text-gray-700 text-lg mb-8 p-4 bg-blue-50 border-l-4 border-primary rounded">
              Mix of all 5 sections: Numbers, Letters, Opposites, Arithmetic, and Brain Teasers
            </p>
            <div className="space-y-12">
              {/* Section 1: Number to Letter */}
              <div>
                <h4 className="text-xl font-bold text-primary mb-4">Section 1: Number to Letter (A=1, B=2, etc.)</h4>
                <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-3">
                  {numberToCharProblems.slice(0, 13).map((problem) => (
                    <div key={problem.id} className="bg-gradient-to-br from-gray-50 to-gray-100 p-3 rounded-lg shadow-sm">
                      <div className="text-lg font-bold text-primary text-center mb-2">{problem.number}</div>
                      <div className="text-center text-sm text-gray-600">= ___</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 2: Letter to Opposite */}
              <div>
                <h4 className="text-xl font-bold text-secondary mb-4">Section 2: Opposite Letter (A↔Z, B↔Y, etc.)</h4>
                <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-3">
                  {charToOppositeProblems.slice(0, 13).map((problem) => (
                    <div key={problem.id} className="bg-gradient-to-br from-gray-50 to-gray-100 p-3 rounded-lg shadow-sm">
                      <div className="text-lg font-bold text-secondary text-center mb-2">{problem.char}</div>
                      <div className="text-center text-sm text-gray-600">↔ ___</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 3: Quick Math Facts */}
              <div>
                <h4 className="text-xl font-bold text-green-600 mb-4">Section 3: Quick Math Facts</h4>
                <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {[
                    '7 + 8',
                    '9 × 6',
                    '15 − 7',
                    '24 ÷ 4',
                    '12 + 9',
                    '8 × 7',
                    '20 − 8',
                    '36 ÷ 6',
                    '11 + 6',
                    '9 × 9',
                    '25 − 10',
                    '48 ÷ 8',
                    '15 + 7',
                  ].map((problem, idx) => (
                    <div key={idx} className="bg-gradient-to-br from-green-50 to-green-100 p-3 rounded-lg shadow-sm">
                      <div className="text-base font-bold text-green-700 text-center mb-2">{problem}</div>
                      <div className="text-center text-sm text-gray-600">= ___</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 4: Logic Puzzles */}
              <div>
                <h4 className="text-xl font-bold text-purple-600 mb-4">Section 4: Logic Puzzles</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    'If A=1, B=2, C=3, then what is Z?',
                    'What number comes next: 2, 4, 6, 8, ___?',
                    'What is half of 100?',
                    'If you add 25 to 50, what do you get?',
                  ].map((puzzle, idx) => (
                    <div key={idx} className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg shadow-sm border-l-4 border-purple-600">
                      <div className="text-base font-semibold text-purple-700 mb-3">{puzzle}</div>
                      <div className="text-base font-bold text-gray-600">Answer: ___________</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 5: Pattern Recognition */}
              <div>
                <h4 className="text-xl font-bold text-orange-600 mb-4">Section 5: Pattern Recognition</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    '1, 1, 2, 3, 5, 8, ___ (Fibonacci)',
                    '10, 20, 30, 40, ___ (Multiples)',
                    '100, 90, 80, 70, ___ (Countdown)',
                    'A, C, E, G, ___ (Letters)',
                    '1, 4, 9, 16, 25, ___ (Squares)',
                    '2, 3, 5, 7, 11, ___ (Primes)',
                  ].map((pattern, idx) => (
                    <div key={idx} className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg shadow-sm border-l-4 border-orange-600">
                      <div className="text-base font-semibold text-orange-700 mb-3">{pattern}</div>
                      <div className="text-base font-bold text-gray-600">Next: ___________</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <style>{`
              @media print {
                #mix-section {
                  page-break-inside: avoid;
                }
                #mix-section > div:not(:first-child) {
                  page-break-inside: avoid;
                  margin-top: 24px;
                }
                .flex.justify-end {
                  display: none;
                }
              }
            `}</style>
          </div>
        )}
      </div>

      {/* Reference Table */}
      <div className="mt-8 p-6 md:p-8 bg-gradient-to-r from-gray-100 to-gray-200 rounded-lg">
        <h3 className="text-2xl font-bold text-gray-800 text-center mb-6">📋 Reference</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-13 gap-3">
          {alphabet.map((char, idx) => (
            <div key={char} className="bg-white p-3 rounded-lg text-center shadow-sm">
              <div className="text-xs font-semibold text-gray-600 mb-1">#{idx + 1}</div>
              <div className="text-lg font-bold text-primary">{char}</div>
              <div className="text-xs text-secondary font-semibold mt-1">{oppositeMap[char]}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ReasoningPractice;
