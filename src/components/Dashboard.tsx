import React, { useState } from 'react';
import { Play, Download, Mic, ChevronDown } from 'lucide-react';
import EmotionTimeline from './EmotionTimeline';
import SystemHeader from './SystemHeader';

interface AudioChunk {
  id: string;
  duration: string;
  mostConfidentEmotion: string;
  confidence: number;
  emotions: Record<string, number>;
}

const Dashboard = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [selectedModel, setSelectedModel] = useState('English V2');
  const [hasData, setHasData] = useState(true);

  const audioChunks: AudioChunk[] = hasData ? [
    {
      id: '#0',
      duration: '5s',
      mostConfidentEmotion: 'Fear',
      confidence: 81,
      emotions: {
        Fear: 61,
        Disgust: 12,
        Sad: 9,
        Surprise: 7,
        Angry: 6,
        Happy: 3,
        Neutral: 2
      }
    },
    {
      id: '#1',
      duration: '5s',
      mostConfidentEmotion: 'Fear',
      confidence: 98,
      emotions: {
        Fear: 88,
        Sad: 1,
        Disgust: 0,
        Happy: 0,
        Surprise: 0,
        Angry: 0,
        Neutral: 0
      }
    }
  ] : [];

  const lastEmotion = hasData ? { name: 'Disgust', confidence: 49, emoji: '🤢' } : null;
  const mostCommonEmotion = hasData ? { name: 'Fear', confidence: 73, emoji: '😨' } : null;
  const averageConfidence = hasData ? 73 : null;

  const handleRecordingToggle = () => {
    setIsRecording(!isRecording);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SystemHeader />
      <div className="flex">
        <div className="w-96 bg-white border-r border-gray-200 flex flex-col">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center text-white font-semibold text-sm">
                UI
              </div>
              <h2 className="text-lg font-semibold text-gray-900">Chunks</h2>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-6">
            {audioChunks.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 font-medium">No audio chunks yet</p>
                <p className="text-gray-400 text-sm mt-1">Start recording to see audio chunks</p>
              </div>
            ) : (
              <div className="space-y-6">
                {audioChunks.map((chunk) => (
                  <div key={chunk.id} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-gray-500">{chunk.id}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500">{chunk.duration}</span>
                        <button className="text-gray-400 hover:text-gray-600">
                          <Download size={16} />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mb-4">
                      <button className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-colors">
                        <Play size={16} />
                      </button>
                      <div className="flex-1 h-16 rounded overflow-hidden">
                        <svg className="w-full h-full bg-transparent" viewBox="0 0 400 64" preserveAspectRatio="none">
                          <polyline
                            fill="none"
                            stroke="#3B82F6"
                            strokeWidth="1"
                            points={
                              Array.from({ length: 400 }, (_, i) => {
                                const time = i / 400;
                                let amplitude = 0;
                                amplitude += Math.sin(time * Math.PI * 40) * 0.6;
                                amplitude += Math.sin(time * Math.PI * 80) * 0.3;
                                amplitude += Math.sin(time * Math.PI * 120) * 0.2;
                                const envelope = Math.sin(time * Math.PI * 8) * 0.5 + 0.5;
                                amplitude *= envelope;
                                amplitude += (Math.random() - 0.5) * 0.1;
                                const y = 32 + amplitude * 28;
                                return `${i},${y}`;
                              }).join(' ')
                            }
                          />
                          <line x1="0" y1="32" x2="400" y2="32" stroke="#374151" strokeWidth="0.5" opacity="0.3" />
                        </svg>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">😨</span>
                        <span className="text-sm text-gray-600">MOST CONFIDENT EMOTION</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-semibold text-blue-600">{chunk.confidence}%</span>
                        <button className="text-green-500">✓</button>
                        <button className="text-red-500">✗</button>
                      </div>
                    </div>
                    <p className="text-lg font-semibold text-gray-900 mb-3">{chunk.mostConfidentEmotion}</p>

                    <div className="text-xs text-gray-500 mb-2">Top Emotions</div>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(chunk.emotions).map(([emotion, percentage]) => (
                        <span
                          key={emotion}
                          className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                        >
                          {emotion} ({percentage}%)
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-gray-200 p-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Emotion Timeline</h3>
            <EmotionTimeline hasData={hasData} />
          </div>
        </div>

        <div className="flex-1 p-8">
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center">
                  <div className="text-white text-lg">📊</div>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">VOICE ANALYSIS SYSTEM</h1>
                  <p className="text-gray-600">Toyota Advanced Emotion Detection Technology</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-red-600">TOYOTA</div>
                <div className="text-sm text-gray-500">MULTIMEDIA</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-6 mb-12">
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Last Emotion</h3>
              <div className="text-3xl mb-2">{lastEmotion?.emoji || '–'}</div>
              <div className="text-2xl font-bold text-gray-900">
                {lastEmotion?.name || '–'}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Confidence</h3>
              <div className="text-4xl font-bold text-gray-900 mt-4">
                {lastEmotion?.confidence ? `${lastEmotion.confidence}%` : '–'}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Most Common Emotion</h3>
              <div className="text-3xl mb-2">{mostCommonEmotion?.emoji || '–'}</div>
              <div className="text-2xl font-bold text-gray-900">
                {mostCommonEmotion?.name || '–'}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Average Confidence</h3>
              <div className="text-4xl font-bold text-gray-900 mt-4">
                {averageConfidence ? `${averageConfidence}%` : '–'}
              </div>
            </div>
          </div>

          <div className="border-t border-gray-300 mb-12"></div>

          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Choose SER model</h3>

            <div className="max-w-xs mx-auto mb-4">
              <div className="relative">
                <select
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 pr-10 text-gray-900 appearance-none focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="English V1">🇺🇸 English V1</option>
                  <option value="English V2">🇺🇸 English V2</option>
                  <option value="Japanese V1">🇯🇵 Japanese V1</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              </div>
              <p className="text-xs text-gray-500 mt-2">
                model trained on raw wavforms: {selectedModel === 'English V2' ? 'accuracy: 87%' : 'accuracy: 81%'}
              </p>
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mb-4">Start recording to see audio chunks</h3>
            <p className="text-gray-600 mb-8">Press the TOYOTA button to begin advanced voice analysis</p>

            <div className="flex flex-col items-center">
              <button
                onClick={handleRecordingToggle}
                className={`w-32 h-32 rounded-full border-4 flex items-center justify-center transition-all duration-200 ${
                  isRecording
                    ? 'border-red-500 bg-red-50 animate-pulse'
                    : 'border-red-600 bg-white hover:bg-red-50'
                }`}
              >
                <div className="flex flex-col items-center">
                  <Mic
                    size={32}
                    className={isRecording ? 'text-red-500' : 'text-red-600'}
                  />
                  <span className="text-xs font-semibold text-red-600 mt-1">TOYOTA</span>
                </div>
              </button>

              <div className="flex items-center mt-4">
                <div className={`w-2 h-2 rounded-full mr-2 ${
                  isRecording ? 'bg-red-500' : 'bg-green-500'
                }`}></div>
                <span className="text-sm font-medium text-gray-600">
                  {isRecording ? 'RECORDING' : 'READY'}
                </span>
              </div>
            </div>

            <button
              onClick={() => setHasData(!hasData)}
              className="mt-8 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm"
            >
              {hasData ? 'Show Empty State' : 'Show Data State'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
