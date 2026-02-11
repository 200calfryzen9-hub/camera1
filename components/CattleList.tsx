import React from 'react';
import { CattleData } from '../types';
import { Icons } from '../constants';

interface CattleListProps {
  cattle: CattleData[];
  onAddNew: () => void;
  onDelete: (id: string) => void;
}

export const CattleList: React.FC<CattleListProps> = ({ cattle, onAddNew, onDelete }) => {
  if (cattle.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-gray-400 space-y-4">
        <Icons.Cow />
        <p>登録されたデータはありません</p>
        <button
          onClick={onAddNew}
          className="mt-4 px-6 py-2 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 transition flex items-center gap-2 font-bold"
        >
          <Icons.Plus />
          <span>新しく登録する</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-20">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-lg font-bold text-gray-800">登録一覧 ({cattle.length}頭)</h2>
      </div>

      <div className="space-y-3">
        {cattle.map((cow) => (
          <div key={cow.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 relative group">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-gray-900">{cow.name || '名称未設定'}</span>
                  {cow.gender && (
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${
                      cow.gender === '雄' ? 'bg-blue-50 border-blue-200 text-blue-700' : 
                      cow.gender === '雌' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-gray-50 border-gray-200 text-gray-600'
                    }`}>
                      {cow.gender}
                    </span>
                  )}
                </div>
                <div className="text-sm text-gray-500 font-mono mt-0.5">#{cow.registrationNumber}</div>
              </div>
              <button 
                onClick={() => onDelete(cow.id)}
                className="text-gray-300 hover:text-red-500 p-1"
                aria-label="削除"
              >
                <Icons.Trash />
              </button>
            </div>
            
            <div className="mt-3 grid grid-cols-2 gap-y-1 text-sm text-gray-600">
               <div><span className="text-xs text-gray-400">生年月日:</span> {cow.birthDate || '-'}</div>
               <div><span className="text-xs text-gray-400">品種:</span> {cow.breed || '-'}</div>
               <div className="col-span-2 mt-1 pt-2 border-t border-gray-100 flex gap-4 text-xs">
                  <div>
                    <span className="text-gray-400 block">父</span>
                    <span className="font-medium">{cow.father || '-'}</span>
                  </div>
                   <div>
                    <span className="text-gray-400 block">母の父</span>
                    <span className="font-medium">{cow.maternalGrandfather || '-'}</span>
                  </div>
               </div>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Action Button */}
      <button
        onClick={onAddNew}
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-600 text-white rounded-full shadow-xl flex items-center justify-center hover:bg-green-700 transition z-20"
      >
        <Icons.Plus />
      </button>
    </div>
  );
};
