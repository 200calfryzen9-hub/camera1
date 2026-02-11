import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Icons } from '../constants';

interface ImageCaptureProps {
  onImageSelected: (base64: string) => void;
  isLoading: boolean;
}

export const ImageCapture: React.FC<ImageCaptureProps> = ({ onImageSelected, isLoading }) => {
  const [useCamera, setUseCamera] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Stop camera stream cleanup
  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => stopStream();
  }, [stopStream]);

  const startCamera = async () => {
    setUseCamera(true);
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: 'environment', // Prefer back camera
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play(); // Required for iOS
      }
    } catch (err) {
      console.error("Camera access error:", err);
      setCameraError("カメラを起動できませんでした。ファイルアップロードを使用してください。(HTTPS接続が必要です)");
      setUseCamera(false);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      // Match canvas size to video stream
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const base64 = canvas.toDataURL('image/jpeg', 0.8);
        stopStream();
        onImageSelected(base64);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        onImageSelected(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  if (isLoading) {
     return (
        <div className="flex flex-col items-center justify-center h-full space-y-6 py-20">
          <div className="flex flex-col items-center space-y-3 animate-pulse">
          <div className="p-4 bg-green-600 rounded-full text-white shadow-xl">
            <Icons.Spinner />
          </div>
          <p className="text-lg font-bold text-gray-700">AIが血統書を解析中...</p>
          <p className="text-sm text-gray-500">数秒お待ちください</p>
        </div>
        </div>
     );
  }

  // Live Camera UI
  if (useCamera && !cameraError) {
    return (
      <div className="flex flex-col h-full bg-black relative rounded-xl overflow-hidden shadow-2xl">
        <video 
          ref={videoRef} 
          playsInline // CRITICAL for iOS
          muted 
          autoPlay 
          className="w-full h-full object-cover flex-grow"
        />
        <canvas ref={canvasRef} className="hidden" />
        
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent flex flex-col items-center gap-4">
           <p className="text-white text-xs bg-black/50 px-3 py-1 rounded-full">書類全体が入るように撮影してください</p>
           <div className="flex w-full justify-between items-center px-4">
              <button 
                onClick={() => { stopStream(); setUseCamera(false); }}
                className="text-white text-sm font-medium p-2"
              >
                キャンセル
              </button>
              
              <button 
                onClick={capturePhoto}
                className="w-16 h-16 rounded-full border-4 border-white bg-white/20 active:bg-white transition-all shadow-lg"
                aria-label="撮影"
              />
              
              <div className="w-12"></div> {/* Spacer for alignment */}
           </div>
        </div>
      </div>
    );
  }

  // Default / Fallback UI
  return (
    <div className="flex flex-col items-center justify-center space-y-6 py-10">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-gray-800">血統書をスキャン</h2>
        <p className="text-gray-600 px-4">
          カメラで撮影して、<br/>AIが自動で項目を読み取ります。
        </p>
      </div>

      {cameraError && (
        <div className="text-red-500 text-sm bg-red-50 p-3 rounded-lg mx-4 text-center">
          {cameraError}
        </div>
      )}

      <div className="w-full max-w-xs space-y-4">
        {/* Main Action: Camera */}
        <button 
          onClick={startCamera}
          className="w-full bg-green-600 text-white rounded-xl shadow-lg p-4 flex flex-col items-center justify-center space-y-2 hover:bg-green-700 transition active:scale-95"
        >
          <div className="p-3 bg-green-500 rounded-full">
            <Icons.Camera />
          </div>
          <span className="font-bold text-lg">カメラを起動</span>
        </button>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-gray-50 text-gray-500">または</span>
          </div>
        </div>

        {/* Secondary Action: File Upload */}
        <label className="w-full bg-white border-2 border-dashed border-gray-300 text-gray-600 rounded-xl p-4 flex items-center justify-center space-x-2 cursor-pointer hover:bg-gray-50 hover:border-green-400 transition">
          <Icons.Upload />
          <span className="font-medium">画像ファイルを選択</span>
          <input 
            type="file" 
            accept="image/*" 
            className="hidden" 
            onChange={handleFileChange}
          />
        </label>
      </div>

      <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 text-sm text-blue-800 mt-4 mx-4">
        <p className="font-bold mb-1">💡 ヒント</p>
        <p className="text-xs opacity-90">
          iPhoneをお使いの場合、「カメラを起動」が動かないときは、下の「画像ファイルを選択」から「写真を撮る」を選ぶこともできます。
        </p>
      </div>
    </div>
  );
};
