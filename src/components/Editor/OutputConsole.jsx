const OutputConsole = ({ output, onClear }) => {
  return (
    <div className="output-wrapper">
      <textarea
        className="output-console"
        readOnly
        value={output}
        placeholder="Output appears here..."
      />
      {output && (
        <button 
          className="clear-output-btn" 
          onClick={onClear}
          title="Clear output"
        >
          Clear
        </button>
      )}
    </div>
  );
};

export default OutputConsole;
