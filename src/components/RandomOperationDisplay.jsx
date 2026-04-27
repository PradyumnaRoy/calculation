import { useRef } from 'react';
import { Download } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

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

function RandomOperationDisplay({ operations }) {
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

      pdf.save('operations-problems.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  if (operations.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-900 rounded-lg border-2 border-dashed border-gray-700">
        <p className="text-gray-400 text-lg">No problems generated. Please adjust the range.</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="mb-8 flex justify-end gap-4">
        <button
          onClick={handleDownloadPDF}
          className="px-6 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-md hover:shadow-lg flex items-center gap-2"
        >
          <Download className="w-5 h-5" />
          Download PDF
        </button>
      </div>

      <div ref={contentRef} className="mb-12 p-6 bg-gray-800 rounded-lg">
        <div className="mb-12" id="operations-section">
          <h3 className="text-2xl font-bold text-gray-200 mb-6 pb-3 border-b-2 border-blue-500">
            Problems
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {operations.map((op, idx) => (
              <div
                key={op.id}
                className="flex flex-col items-center justify-center p-3 bg-gray-900 border-2 border-gray-700 rounded-lg hover:border-blue-500 hover:shadow-md transition-all text-center"
              >
                <span className="font-bold text-sm text-gray-500 mb-2">{idx + 1}.</span>
                <div className="flex items-center justify-center gap-1">
                  <span className="text-lg font-bold text-blue-400">{op.num1}</span>
                  <span className="text-lg font-bold text-blue-400">{getOperationSymbol(op.operation)}</span>
                  <span className="text-lg font-bold text-blue-400">{op.num2}</span>
                </div>
                <span className="text-gray-600 text-sm mx-1">=</span>
                <span className="text-lg font-bold text-gray-500">___</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-12" id="answers-section">
        <h3 className="text-2xl font-bold text-gray-200 mb-6 pb-3 border-b-2 border-purple-500">
          Answers
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {operations.map((op, idx) => (
            <div
              key={`answer-${op.id}`}
              className="flex flex-col items-center justify-center p-3 bg-gray-900 border-2 border-gray-700 rounded-lg hover:border-purple-500 hover:shadow-md transition-all text-center"
            >
              <span className="font-bold text-sm text-gray-500 mb-1">{idx + 1}.</span>
              <span className="text-lg font-bold text-white bg-gradient-to-r from-blue-600 to-purple-600 px-3 py-1 rounded w-full inline-block">
                {op.answer}
              </span>
            </div>
          ))}
        </div>
        </div>
      </div>

      <style>{`
        @media print {
          body {
            background: #1a1a2e;
            color: #e0e0e0;
          }
          .mb-8 {
            display: none;
          }
          #operations-section {
            page-break-after: always;
            margin-bottom: 0;
          }
          #answers-section {
            page-break-before: always;
          }
          #operations-section h3,
          #answers-section h3 {
            margin-top: 0;
            color: #e0e0e0;
          }
          #operations-section .grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 8px;
          }
          #answers-section .grid {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 8px;
          }
          #operations-section .grid > div,
          #answers-section .grid > div {
            background: #2d2d44 !important;
            border-color: #4a4a6a !important;
            color: #e0e0e0;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
          }
          /* Text operators alignment */
          #operations-section .grid > div span {
            display: inline-block !important;
            line-height: 1 !important;
            vertical-align: middle !important;
          }
          /* Fix answer box alignment */
          #answers-section .grid > div span {
            display: block !important;
            line-height: 1.2 !important;
          }
          #answers-section .grid > div .bg-gradient-to-r {
            padding: 4px 8px !important;
            margin: 0 !important;
            line-height: 1.4 !important;
          }
          .p-4 {
            page-break-inside: avoid;
            padding: 8px;
          }
        }
      `}</style>
    </div>
  );
}

export default RandomOperationDisplay;
