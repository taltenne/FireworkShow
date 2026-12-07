import React from 'react';
import { Rgb } from '@/engine/ParticleTypes';
import { MAX_SELECTED_COLORS } from '@/engine/constants';
import { ColorUtils } from '@/engine/utils';

interface BottomBarProps {
  duration: number;
  selectedColors: Rgb[];
  celebrationEnabled: boolean;
  onDurationChange: (duration: number) => void;
  onColorsChange: (colors: Rgb[]) => void;
  onCelebrationToggle: () => void;
}

const BottomBar: React.FC<BottomBarProps> = ({
  duration,
  selectedColors,
  celebrationEnabled,
  onDurationChange,
  onColorsChange,
  onCelebrationToggle,
}) => {
  const addColor = (hex: string) => {
    const newColor = {
      r: parseInt(hex.slice(1, 3), 16),
      g: parseInt(hex.slice(3, 5), 16),
      b: parseInt(hex.slice(5, 7), 16),
    };
    const exists = selectedColors.some(c => ColorUtils.colorsEqual(c, newColor));
    if (!exists && selectedColors.length < MAX_SELECTED_COLORS) {
      onColorsChange([...selectedColors, newColor]);
    }
  };

  return (
    <div className="bottom-bar">
      <div className="duration-slider">
        <label>Duration: {duration.toFixed(1)}s</label>
        <input
          type="range"
          min="1"
          max="5"
          step="0.1"
          value={duration}
          onChange={(e) => onDurationChange(parseFloat(e.target.value))}
          disabled={celebrationEnabled}
        />
      </div>
      <div className="color-picker">
        <div className="color-count">Colors: {selectedColors.length}</div>
        <div className="color-input-group">
          <input type="color" onChange={(e) => addColor(e.target.value)} />
          <button onClick={() => onColorsChange([])}>Clear All</button>
        </div>
        <div className="color-chips">
          {selectedColors.map((color, index) => (
            <div
              key={index}
              className="color-chip"
              style={{ backgroundColor: ColorUtils.rgbToString(color) }}
              onClick={() => onColorsChange(selectedColors.filter((_, i) => i !== index))}
            >
              <div className="color-chip-remove">×</div>
            </div>
          ))}
        </div>
      </div>
      <div className="celebration-toggle">
        <button onClick={onCelebrationToggle}>
          {celebrationEnabled ? 'Stop Celebration' : 'Start Celebration'}
        </button>
      </div>
    </div>
  );
};

export default BottomBar;
