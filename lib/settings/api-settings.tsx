import React, { useState } from 'react';
import { connect } from 'react-redux';
import { updateChatSettings } from '../state/ai-chat/actions';

const ApiSettings = ({ chatSettings, updateChatSettings }) => {
  const [apiProviders, setApiProviders] = useState(chatSettings.apiProviders || [
    { name: 'OpenRouter', baseURL: 'https://openrouter.ai/api/v1', apiKey: '', models: [], selectedModels: [] },
    { name: 'Groq', baseURL: 'https://api.groq.com/openai/v1', apiKey: '', models: [], selectedModels: [] },
    { name: 'NVIDIA', baseURL: 'https://ai.nvidia.com/v1', apiKey: '', models: [], selectedModels: [] },
    { name: 'Gemini', baseURL: 'https://generativelanguage.googleapis.com/v1beta', apiKey: '', models: [], selectedModels: [] },
    { name: 'OpenAI', baseURL: 'https://api.openai.com/v1', apiKey: '', models: [], selectedModels: [] },
    { name: 'Anthropic', baseURL: 'https://api.anthropic.com/v1', apiKey: '', models: [], selectedModels: [] },
    { name: 'Perplexity', baseURL: 'https://api.perplexity.ai', apiKey: '', models: [], selectedModels: [] },
    { name: 'GLM', baseURL: 'https://z.ai/api/v1', apiKey: '', models: [], selectedModels: [] },
  ]);

  const [customProvider, setCustomProvider] = useState({ name: '', baseURL: '', apiKey: '', models: [], selectedModels: [] });
  const [searchTerm, setSearchTerm] = useState('');

  const handleAddCustomProvider = () => {
    if (customProvider.name && customProvider.baseURL) {
      const updatedProviders = [...apiProviders, customProvider];
      setApiProviders(updatedProviders);
      updateChatSettings({ apiProviders: updatedProviders });
      setCustomProvider({ name: '', baseURL: '', apiKey: '', models: [], selectedModels: [] });
    }
  };

  const handleFetchModels = async (index) => {
    const provider = apiProviders[index];
    try {
      const response = await fetch(`${provider.baseURL}/models`, {
        headers: {
          'Authorization': `Bearer ${provider.apiKey}`,
        },
      });
      const data = await response.json();
      const updatedProviders = [...apiProviders];
      updatedProviders[index].models = data.data.map(model => model.id);
      setApiProviders(updatedProviders);
      updateChatSettings({ apiProviders: updatedProviders });
    } catch (error) {
      console.error('Error fetching models:', error);
    }
  };

  const handleModelSelection = (providerIndex, model) => {
    const updatedProviders = [...apiProviders];
    const provider = updatedProviders[providerIndex];
    if (provider.selectedModels.includes(model)) {
      provider.selectedModels = provider.selectedModels.filter(m => m !== model);
    } else {
      provider.selectedModels.push(model);
    }
    setApiProviders(updatedProviders);
    updateChatSettings({ apiProviders: updatedProviders });
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">API Configuration</h2>
      {apiProviders.map((provider, index) => (
        <div key={index} className="mb-4 p-4 border rounded">
          <h3 className="text-lg font-semibold">{provider.name}</h3>
          <div className="mb-2">
            <label className="block text-sm font-medium">Base URL</label>
            <input
              type="text"
              value={provider.baseURL}
              className="w-full p-2 border rounded"
              readOnly
            />
          </div>
          <div className="mb-2">
            <label className="block text-sm font-medium">API Key</label>
            <input
              type="password"
              className="w-full p-2 border rounded"
              onChange={(e) => {
                const updatedProviders = [...apiProviders];
                updatedProviders[index].apiKey = e.target.value;
                setApiProviders(updatedProviders);
                updateChatSettings({ apiProviders: updatedProviders });
              }}
            />
          </div>
          <button
            onClick={() => handleFetchModels(index)}
            className="px-4 py-2 bg-gray-500 text-white rounded mb-2"
          >
            Fetch Models
          </button>
          {provider.models.length > 0 && (
            <div>
              <input
                type="text"
                placeholder="Search models..."
                className="w-full p-2 border rounded mb-2"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <div className="max-h-40 overflow-y-auto border rounded p-2">
                {provider.models
                  .filter(model => model.toLowerCase().includes(searchTerm.toLowerCase()))
                  .map(model => (
                    <div key={model} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={provider.selectedModels.includes(model)}
                        onChange={() => handleModelSelection(index, model)}
                        className="mr-2"
                      />
                      <span>{model}</span>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      ))}

      <div className="mt-4 p-4 border rounded">
        <h3 className="text-lg font-semibold">Add Custom Provider</h3>
        <div className="mb-2">
          <label className="block text-sm font-medium">Provider Name</label>
          <input
            type="text"
            value={customProvider.name}
            onChange={(e) => setCustomProvider({ ...customProvider, name: e.target.value })}
            className="w-full p-2 border rounded"
          />
        </div>
        <div className="mb-2">
          <label className="block text-sm font-medium">Base URL</label>
          <input
            type="text"
            value={customProvider.baseURL}
            onChange={(e) => setCustomProvider({ ...customProvider, baseURL: e.target.value })}
            className="w-full p-2 border rounded"
          />
        </div>
        <button
          onClick={handleAddCustomProvider}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Add Provider
        </button>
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

export default connect(mapStateToProps, mapDispatchToProps)(ApiSettings);
