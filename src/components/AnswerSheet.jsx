import { useState, useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

function AnswerSheet() {
  const [selectedOperation, setSelectedOperation] = useState('multiplication');
  const [range, setRange] = useState({ from: 1, to: 10 });
  const contentRef = useRef(null);

  const handleRangeChange = (e) => {
    const { name, value } = e.target;
    setRange((prev) => ({
      ...prev,
      [name]: parseInt(value) || 0,
    }));
  };

  const generateAnswers = () => {
    const { from, to } = range;
    const answers = [];

    if (selectedOperation === 'multiplication') {
      for (let i = from; i <= to; i++) {
        for (let j = from; j <= to; j++) {
          answers.push({
            problem: `${i} × ${j}`,
            answer: i * j,
          });
        }
      }
    } else if (selectedOperation === 'addition') {
      for (let i = from; i <= to; i++) {
        for (let j = from; j <= to; j++) {
          answers.push({
            problem: `${i} + ${j}`,
            answer: i + j,
          });
        }
      }
    } else if (selectedOperation === 'subtraction') {
      for (let i = from; i <= to; i++) {
        for (let j = from; j <= to; j++) {
          const a = Math.max(i, j);
          const b = Math.min(i, j);
          answers.push({
            problem: `${a} − ${b}`,
            answer: a - b,
          });
        }
      }
    } else if (selectedOperation === 'division') {
      for (let i = from; i <= to; i++) {
        for (let j = from; j <= to; j++) {
          if (j !== 0) {
            answers.push({
              problem: `${i * j} ÷ ${j}`,
              answer: i,
            });
          }
        }
      }
    }

    return answers;
  };

  const answers = generateAnswers();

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

      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      // Add image to PDF, handling multiple pages if needed
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      const filename = `${selectedOperation}-answers-${range.from}-to-${range.to}.pdf`;
      pdf.save(filename);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-8">📋 Answer Sheet</h2>

      <div className="flex flex-col md:flex-row gap-4 md:gap-6 mb-8 p-6 bg-gradient-to-r from-gray-100 to-gray-200 rounded-lg flex-wrap items-end">
        <div className="flex flex-col gap-2">
          <label htmlFor="operation" className="font-semibold text-gray-700">Operation:</label>
          <select
            id="operation"
            value={selectedOperation}
            onChange={(e) => setSelectedOperation(e.target.value)}
            className="px-4 py-2 border-2 border-primary rounded-lg focus:outline-none focus:border-secondary focus:ring-2 focus:ring-primary/20 transition-all"
          >
            <option value="multiplication">Multiplication</option>
            <option value="addition">Addition</option>
            <option value="subtraction">Subtraction</option>
            <option value="division">Division</option>
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="from" className="font-semibold text-gray-700">From:</label>
          <input
            id="from"
            type="number"
            name="from"
            value={range.from}
            onChange={handleRangeChange}
            min="0"
            max="1000"
            className="px-4 py-2 border-2 border-primary rounded-lg focus:outline-none focus:border-secondary focus:ring-2 focus:ring-primary/20 transition-all min-w-20"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="to" className="font-semibold text-gray-700">To:</label>
          <input
            id="to"
            type="number"
            name="to"
            value={range.to}
            onChange={handleRangeChange}
            min="0"
            max="1000"
            className="px-4 py-2 border-2 border-primary rounded-lg focus:outline-none focus:border-secondary focus:ring-2 focus:ring-primary/20 transition-all min-w-20"
          />
        </div>

        <button
          className="px-6 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-md hover:shadow-lg"
          onClick={handleDownloadPDF}
        >
          ⬇️ Download PDF
        </button>
      </div>

      <div ref={contentRef} className="mb-8 p-6 bg-white rounded-lg">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b-2 border-primary">
          {selectedOperation.charAt(0).toUpperCase() + selectedOperation.slice(1)} - Answers ({range.from} to {range.to})
        </h3>

        {answers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {answers.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 p-4 bg-white border-2 border-gray-200 rounded-lg hover:border-primary hover:shadow-md transition-all">
                <span className="font-semibold text-gray-800 flex-1">{item.problem}</span>
                <span className="text-lg font-bold text-primary">=</span>
                <span className="font-bold text-white bg-gradient-to-r from-primary to-secondary px-3 py-1 rounded text-center min-w-12">{item.answer}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
            <p className="text-gray-500 text-lg">No problems generated. Please adjust the range.</p>
          </div>
        )}

        {/* Additional Reference Sections */}
        <div className="mt-8 p-6 md:p-8 bg-gradient-to-r from-gray-100 to-gray-200 rounded-lg">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">📚 Additional References</h3>

          {selectedOperation === 'multiplication' && (
            <div className="bg-white p-6 rounded-lg border-l-4 border-primary">
              <h4 className="text-xl font-bold text-primary mb-4">Multiplication Table Reference</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm md:text-base">
                  <tbody>
                    {Array.from({ length: Math.min(10, range.to - range.from + 1) }).map((_, i) => (
                      <tr key={i}>
                        {Array.from({ length: 10 }).map((_, j) => (
                          <td key={j} className="p-2 text-center bg-blue-50 border border-gray-200 font-semibold text-primary">
                            {(i + range.from) * (j + 1)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {selectedOperation === 'division' && (
            <div className="bg-white p-6 rounded-lg border-l-4 border-primary">
              <h4 className="text-xl font-bold text-primary mb-3">Division Facts</h4>
              <p className="text-gray-700 leading-relaxed">
                Division is the inverse of multiplication. If a × b = c, then c ÷ b = a
              </p>
            </div>
          )}

          {selectedOperation === 'subtraction' && (
            <div className="bg-white p-6 rounded-lg border-l-4 border-primary">
              <h4 className="text-xl font-bold text-primary mb-3">Subtraction Tips</h4>
              <p className="text-gray-700 leading-relaxed">
                Always subtract the smaller number from the bigger number to get a positive result.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AnswerSheet;
