import React from 'react';

interface EmotionTimelineProps {
  hasData: boolean;
}

const EmotionTimeline: React.FC<EmotionTimelineProps> = ({ hasData }) => {
  const emotions = [
    'HAPPY',
    'SURPRISE', 
    'NEUTRAL',
    'DISGUST',
    'SAD',
    'FEAR',
    'ANGRY'
  ];

  const timeLabels = ['11:41 AM', '11:42 AM', '11:43 AM'];

  
  const dataPoints = hasData ? [
    { emotion: 'FEAR', time: 1, value: 0.8 },
    { emotion: 'FEAR', time: 2, value: 0.9 },
    { emotion: 'DISGUST', time: 2.5, value: 0.6 },
    { emotion: 'SURPRISE', time: 1.5, value: 0.4 },
  ] : [];

  return (
    <div className="relative">
      <div className="flex flex-col space-y-3">
        {emotions.map((emotion) => (
          <div key={emotion} className="flex items-center">
            <div className="w-16 text-xs font-medium text-gray-600 text-right mr-3">
              {emotion}
            </div>
            <div className="flex-1 h-4 bg-gray-100 rounded-sm relative">
              <div className="absolute inset-0 flex">
                <div className="flex-1 border-r border-gray-200"></div>
                <div className="flex-1 border-r border-gray-200"></div>
                <div className="flex-1"></div>
              </div>
              
              
              {hasData && dataPoints
                .filter(point => point.emotion === emotion)
                .map((point, index) => (
                  <div
                    key={index}
                    className="absolute top-1/2 transform -translate-y-1/2 w-3 h-3 rounded-full"
                    style={{
                      left: `${(point.time / 3) * 100}%`,
                      backgroundColor: emotion === 'FEAR' ? '#3B82F6' : 
                                     emotion === 'DISGUST' ? '#10B981' :
                                     emotion === 'SURPRISE' ? '#F59E0B' : '#6B7280'
                    }}
                  />
                ))}
              
              {hasData && dataPoints
                .filter(point => point.emotion === emotion)
                .slice(0, -1)
                .map((point, index) => {
                  const nextPoint = dataPoints.filter(p => p.emotion === emotion)[index + 1];
                  if (!nextPoint) return null;
                  
                  return (
                    <div
                      key={`line-${index}`}
                      className="absolute top-1/2 h-px bg-blue-400"
                      style={{
                        left: `${(point.time / 3) * 100}%`,
                        width: `${((nextPoint.time - point.time) / 3) * 100}%`,
                      }}
                    />
                  );
                })}
            </div>
          </div>
        ))}
      </div>
      
      
      <div className="flex mt-2 ml-19">
        <div className="w-16 mr-3"></div>
        <div className="flex-1 flex justify-between text-xs text-gray-500">
          {timeLabels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      </div>

      
      {!hasData && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-gray-400 text-sm">No data yet</span>
        </div>
      )}
    </div>
  );
};

export default EmotionTimeline;