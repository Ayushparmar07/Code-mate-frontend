import Editor from "@monaco-editor/react";

const CodeEditor = ({ language, code, onChange }) => {
  return (
    <Editor
      height="100%"
      width="100%"
      theme="vs-dark"
      language={language}
      value={code}
      onChange={onChange}
      options={{
        minimap: { enabled: false },
        fontSize: 14,
        automaticLayout: true,
      }}
    />
  );
};

export default CodeEditor;
