import React, { useState } from 'react';
import { ScannedData } from '../types';
import { Icons } from '../constants';

interface DataEditorProps {
  initialData: ScannedData;
  onSave: (data: ScannedData) => void;
  onCancel: () => void;
}

export const DataEditor: React.FC<DataEditorProps> = ({ initialData, onSave, onCancel }) => {
  const [formData, setFormData] = useState<ScannedData>(initialData);
  const [showImage, setShowImage] = useState(true);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full gap-4">
      {/* Visual Verification Section */}
      {formData.imageUrl && showImage && (
        <div className="bg-gray-900 rounded-lg overflow-hidden shadow-md flex-shrink-0 h-48 sm:h-64 relative group">
          <img 
            src={formData.imageUrl} 
            alt="Original Document" 
            className="w-full h-full object-contain"
          />
          <button
            type="button"
            onClick={() => setShowImage(false)}
            className="absolute top-2 right-2 bg-black/60 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
          <div className="absolute bottom-2 left-2 text-xs text-white bg-black/50 px-2 py-1 rounded">
            画像と照らし合わせて確認してください
          </div>
        </div>
      )}

      {formData.imageUrl && !showImage && (
         <button
            type="button"
            onClick={() => setShowImage(true)}
            className="text-xs text-green-700 underline text-left"
          >
            + 元の画像を表示
          </button>
      )}

      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex-grow overflow-y-auto">
        <div className="border-b pb-2 mb-4">
          <h3 className="text-lg font-bold text-gray-800">登録内容の確認・修正</h3>
          <p className="text-xs text-gray-500">
            書式の異なる書類でも、AIが自動で項目を割り当てています。<br/>
            間違いがある場合は手動で修正してください。
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">個体識別番号 / 登録番号</label>
            <input
              type="text"
              name="registrationNumber"
              value={formData.registrationNumber}
              onChange={handleChange}
              placeholder="例: 1234567890"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 font-mono text-lg"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">名号</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>
             <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">性別</label>
               <select
                 name="gender"
                 value={formData.gender}
                 onChange={handleChange}
                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
               >
                 <option value="">不明</option>
                 <option value="雌">雌</option>
                 <option value="雄">雄</option>
                 <option value="去勢">去勢</option>
               </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">生年月日</label>
            <input
              type="date"
              name="birthDate"
              value={formData.birthDate}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          
           <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">品種</label>
            <input
              type="text"
              name="breed"
              value={formData.breed}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div className="bg-gray-50 p-3 rounded-md space-y-3">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">血統情報</p>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">父</label>
              <input
                type="text"
                name="father"
                value={formData.father}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">母</label>
                <input
                  type="text"
                  name="mother"
                  value={formData.mother}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">母の父</label>
                <input
                  type="text"
                  name="maternalGrandfather"
                  value={formData.maternalGrandfather}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                />
              </div>
            </div>
          </div>
          
          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">メモ (その他抽出情報)</label>
             <textarea
               name="notes"
               value={formData.notes || ''}
               onChange={handleChange}
               rows={2}
               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
               placeholder="その他、記載しておきたい情報"
             />
          </div>
        </div>

        <div className="flex gap-3 mt-6 pt-4 border-t sticky bottom-0 bg-white pb-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
          >
            キャンセル
          </button>
          <button
            type="submit"
            className="flex-1 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-bold shadow-sm flex justify-center items-center gap-2"
          >
            <Icons.Check />
            <span>保存する</span>
          </button>
        </div>
      </div>
    </form>
  );
};
