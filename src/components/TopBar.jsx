
import {
  Trophy,
  HardHat,
  ShieldCheck,
  Phone,
  ThumbsUp,
  BriefcaseBusiness,
  Camera
} from "lucide-react";

import "./TopBar.css";

function TopBar() {
  return (
    <div className="topbar">

      <div className="topbar-left">

        <div className="topbar-item">
          <Trophy size={14} />
          <span>30+ Years of Excellence</span>
        </div>

        <div className="topbar-item">
          <HardHat size={14} />
          <span>500+ Projects Completed</span>
        </div>

        <div className="topbar-item">
          <ShieldCheck size={14} />
          <span>Safety First, Always</span>
        </div>

      </div>

      <div className="topbar-right">

        <div className="topbar-item">
          <Phone size={14} />
          <span>(91+) 123-4567</span>
        </div>

        <ThumbsUp size={14} />
        <BriefcaseBusiness size={14} />
        <Camera size={14} />

      </div>

    </div>
  );
}

export default TopBar;
