function RangeInput({ onRangeChange, operation = 'Operation' }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    const numValue = parseInt(value) || 0;
    
    if (name === 'numOperations' && (numValue < 1 || numValue > 100)) {
      return;
    }
    
    onRangeChange((prev) => ({
      ...prev,
      [name]: numValue,
    }));
  };

  return (
    <div className="bg-gradient-to-r from-gray-100 to-gray-200 p-6 md:p-8 rounded-lg mb-6 md:mb-8 shadow-md">
      <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 text-center">{operation} Practice</h2>
      <div className="flex flex-col md:flex-row gap-6 justify-center mb-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="from" className="font-semibold text-gray-700 text-sm md:text-base">
            From:
          </label>
          <input
            id="from"
            type="number"
            name="from"
            defaultValue="1"
            onChange={handleChange}
            min="0"
            max="1000"
            className="px-4 py-2 border-2 border-primary rounded-lg focus:outline-none focus:border-secondary focus:ring-2 focus:ring-primary/20 transition-all min-w-20 md:min-w-24"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="to" className="font-semibold text-gray-700 text-sm md:text-base">
            To:
          </label>
          <input
            id="to"
            type="number"
            name="to"
            defaultValue="10"
            onChange={handleChange}
            min="0"
            max="1000"
            className="px-4 py-2 border-2 border-primary rounded-lg focus:outline-none focus:border-secondary focus:ring-2 focus:ring-primary/20 transition-all min-w-20 md:min-w-24"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="numOperations" className="font-semibold text-gray-700 text-sm md:text-base">
            Number of Operations:
          </label>
          <input
            id="numOperations"
            type="number"
            name="numOperations"
            defaultValue="10"
            onChange={handleChange}
            min="1"
            max="100"
            className="px-4 py-2 border-2 border-primary rounded-lg focus:outline-none focus:border-secondary focus:ring-2 focus:ring-primary/20 transition-all min-w-20 md:min-w-24"
          />
        </div>
      </div>
      <p className="text-center text-gray-600 text-sm md:text-base italic">Select your range and number of operations above to generate practice problems</p>
    </div>
  );
}

export default RangeInput;
