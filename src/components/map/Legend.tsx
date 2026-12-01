// Legend component visualizes the color scale used for resource density
// (theme `map.colors.hex_ramp`; defaults to the blue ramp, BTAA dark blue = high).
import { getActiveMapColors } from '../../config/institution';

const HEX_RAMP_THRESHOLDS = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9];

function getColor(intensity: number): string {
  const HEX_RAMP_COLORS = getActiveMapColors().hex_ramp;
  for (let i = 0; i < HEX_RAMP_THRESHOLDS.length; i++) {
    if (intensity <= HEX_RAMP_THRESHOLDS[i]) return HEX_RAMP_COLORS[i];
  }
  return HEX_RAMP_COLORS[HEX_RAMP_COLORS.length - 1];
}

export function Legend() {
  return (
    <div className="mt-4 bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <h3 className="text-sm font-medium text-gray-700 mb-3">
        Resource Density
      </h3>
      <div className="flex items-center space-x-2">
        <span className="text-xs text-gray-600">Low</span>
        <div className="flex space-x-1">
          {[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1].map(
            (intensity) => (
              <div
                key={intensity}
                className="w-4 h-4"
                style={{ backgroundColor: getColor(intensity) }}
                title={`${Math.round(intensity * 100)}%`}
              />
            )
          )}
        </div>
        <span className="text-xs text-gray-600">High</span>
      </div>
    </div>
  );
}
