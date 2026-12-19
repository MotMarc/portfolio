import { useSyncExternalStore } from "react";
import { ChevronDown } from "lucide-react";
import {
  getMotionPreference,
  setMotionPreference,
  subscribeToMotion,
  type MotionPreference as Preference,
} from "../motionPreference";

export default function MotionPreference() {
  const preference = useSyncExternalStore(subscribeToMotion, getMotionPreference);
  return (
    <label className="motion-preference mono">
      <span>Motion</span>
      <span className="motion-select">
        <select
          aria-label="Animation preference"
          value={preference}
          onChange={(event) => setMotionPreference(event.target.value as Preference)}
        >
          <option value="system">System</option>
          <option value="full">Full</option>
          <option value="reduced">Reduced</option>
        </select>
        <ChevronDown aria-hidden="true" size={14} strokeWidth={1.5} />
      </span>
    </label>
  );
}
