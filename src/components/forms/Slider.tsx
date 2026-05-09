import './Slider.css';

type SliderProps = {
  min: number | string;
  max: number | string;
  step?: number | string;
  value: number | string;
  onChange: (value: number) => void;
  className?: string;
};

function Slider({ min, max, step, value, onChange, className }: SliderProps) {
  return (
    <input
      className={`slider ${className ?? ''}`.trim()}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(event) => onChange(Number(event.target.value))}
    />
  );
}

export default Slider;
