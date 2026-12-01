import Modal from './ui/Modal';
import Badge from './ui/Badge';
import Button from './ui/Button';
import breakfast from '@/assets/images/breakfast.jpg';
import speaker1 from '@/assets/images/speaker-1.jpg';

export default function SpeakerModal() {
  return (
    <Modal className="speaker-dialog" aria-labelledby="speaker-dialog-title">
      <Button className="speaker-close" aria-label="Close speaker profile">×</Button>
      <div className="speaker-dialog-grid">
        <img src={speaker1} id="speaker-dialog-photo" alt="Speaker portrait profile photo" />
        <div>
          <Badge className="eyebrow">Founder breakfast conversations</Badge>
          <h2 id="speaker-dialog-title">Speaker Name</h2>
          <p className="speaker-announcement">Speaker topic</p>
          <p id="speaker-dialog-description">Speaker description</p>
          <p>Confirmed names and biographies will appear with each breakfast announcement.</p>
          <Button className="btn" href="breakfasts.html">Explore the breakfasts ↗</Button>
        </div>
      </div>
    </Modal>
  );
}
