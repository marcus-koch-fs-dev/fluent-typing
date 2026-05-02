import './DictateProgressDetails.css';

type DictateProgressDetailsProps = {
  isVisible: boolean;
};

function DictateProgressDetails({ isVisible }: DictateProgressDetailsProps) {
  return (
    <section
      className={`dictate-progress-details ${isVisible ? '' : 'is-hidden'}`}
      aria-label="Progress details"
    >
      <span>WPM --</span>
      <span>Acc --</span>
      <span>Chunk --</span>
    </section>
  );
}

export default DictateProgressDetails;
