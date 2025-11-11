import React, { useState } from 'react';
import { connect } from 'react-redux';
import { updateChatSettings } from '../state/ai-chat/actions';

const McpSettings = ({ chatSettings, updateChatSettings }) => {
  const [mcpServers, setMcpServers] = useState(chatSettings.mcpServers || []);
  const [newServer, setNewServer] = useState('');

  const handleAddServer = () => {
    if (newServer.trim()) {
      const updatedServers = [...mcpServers, newServer.trim()];
      setMcpServers(updatedServers);
      updateChatSettings({ mcpServers: updatedServers });
      setNewServer('');
    }
  };

  const handleRemoveServer = (serverToRemove) => {
    const updatedServers = mcpServers.filter(server => server !== serverToRemove);
    setMcpServers(updatedServers);
    updateChatSettings({ mcpServers: updatedServers });
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">MCP Configuration</h2>
      <div className="mb-4">
        <label className="block text-sm font-medium">Remote MCP Servers</label>
        <div className="flex">
          <input
            type="text"
            value={newServer}
            onChange={(e) => setNewServer(e.target.value)}
            className="w-full p-2 border rounded-l"
            placeholder="Enter server address"
          />
          <button
            onClick={handleAddServer}
            className="px-4 py-2 bg-blue-500 text-white rounded-r"
          >
            Add Server
          </button>
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold">Added Servers</h3>
        <ul>
          {mcpServers.map((server, index) => (
            <li key={index} className="flex justify-between items-center p-2 border-b">
              <span>{server}</span>
              <button
                onClick={() => handleRemoveServer(server)}
                className="px-2 py-1 bg-red-500 text-white rounded"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const mapStateToProps = (state) => ({
  chatSettings: state.aiChat.settings,
});

const mapDispatchToProps = {
  updateChatSettings,
};

export default connect(mapStateToProps, mapDispatchToProps)(McpSettings);
