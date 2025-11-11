import { GoogleGenerativeAI } from '@google/generai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const createFileSearchStore = async (displayName) => {
  const fileSearchStore = await genAI.fileSearchStores.create({
    config: { displayName },
  });
  return fileSearchStore;
};

export const uploadToFile = async (file, fileSearchStoreName) => {
  let operation = await genAI.fileSearchStores.uploadToFileSearchStore({
    file,
    fileSearchStoreName,
    config: {
      displayName: 'file-name',
    },
  });

  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 5000));
    operation = await genAI.operations.get({ operation });
  }

  return operation;
};

export const queryFileSearchStore = async (query, fileSearchStoreName) => {
  const response = await genAI.models.generateContent({
    model: "gemini-2.5-flash",
    contents: query,
    config: {
      tools: [
        {
          fileSearch: {
            fileSearchStoreNames: [fileSearchStoreName]
          }
        }
      ]
    }
  });

  return response;
};
