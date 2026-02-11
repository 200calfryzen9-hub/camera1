import React, { useState, useCallback, useEffect } from 'react';
import { Layout } from './components/Layout';
import { ImageCapture } from './components/ImageCapture';
import { DataEditor } from './components/DataEditor';
import { CattleList } from './components/CattleList';
import { AppState, CattleData, ScannedData } from './types';
import { extractCattleDataFromImage } from './services/geminiService';

export default function App() {
  const [appState, setAppState] = useState<AppState>(AppState.HOME);
  const [cattleList, setCattleList] = useState<CattleData[]>([]);
  const [currentDraft, setCurrentDraft] = useState<ScannedData | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Load from LocalStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('cattleList');
    if (saved) {
      try {
        setCattleList(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load saved data");
      }
    }
  }, []);

  // Save to LocalStorage whenever list changes
  useEffect(() => {
    localStorage.setItem('cattleList', JSON.stringify(cattleList));
  }, [cattleList]);

  // Handle Image Selection and API Call
  const handleImageSelected = useCallback(async (base64Image: string) => {
    setIsProcessing(true);
    setErrorMsg(null);
    try {
      // API Call to Gemini
      const extractedData = await extractCattleDataFromImage(base64Image);
      // Attach the original image to the draft for verification
      setCurrentDraft({ ...extractedData, imageUrl: base64Image });
      setAppState(AppState.EDITING);
    } catch (error: any) {
      console.error(error);
      setErrorMsg(error.message || "画像の読み取りに失敗しました。");
    } finally {
      setIsProcessing(false);
    }
  }, []);

  // Handle Save
  const handleSave = (data: ScannedData) => {
    const newData: CattleData = {
      ...data,
      id: Date.now().toString(),
      createdAt: Date.now(),
    };
    setCattleList((prev) => [newData, ...prev]);
    setAppState(AppState.HOME);
    setCurrentDraft(null);
  };

  // Handle Delete
  const handleDelete = (id: string) => {
    if (window.confirm("本当に削除しますか？")) {
      setCattleList(prev => prev.filter(c => c.id !== id));
    }
  };

  // Cancel Editing
  const handleCancelEdit = () => {
    setAppState(AppState.HOME);
    setCurrentDraft(null);
    setErrorMsg(null);
  };

  const startScanning = () => {
    setErrorMsg(null);
    setAppState(AppState.SCANNING);
  };

  const goHome = () => {
    setAppState(AppState.HOME);
    setErrorMsg(null);
  };

  // Simple Router Switch
  const renderContent = () => {
    if (appState === AppState.SCANNING) {
      return (
        <ImageCapture 
          onImageSelected={handleImageSelected} 
          isLoading={isProcessing} 
        />
      );
    }

    if (appState === AppState.EDITING && currentDraft) {
      return (
        <DataEditor 
          initialData={currentDraft} 
          onSave={handleSave} 
          onCancel={handleCancelEdit} 
        />
      );
    }

    return (
      <CattleList 
        cattle={cattleList} 
        onAddNew={startScanning} 
        onDelete={handleDelete}
      />
    );
  };

  return (
    <Layout state={appState} goToHome={goHome}>
      {errorMsg && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded relative" role="alert">
          <span className="block sm:inline">{errorMsg}</span>
        </div>
      )}
      {renderContent()}
    </Layout>
  );
}
