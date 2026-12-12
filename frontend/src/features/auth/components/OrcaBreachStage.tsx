import { memo } from 'react';
import orcaLeaping from '../../../assets/orca-leaping.png';
import oceanBack from '../../../assets/ocean-back.png';
import oceanFront from '../../../assets/ocean-front.png';
import OceanWaterCanvas from './OceanWaterCanvas';

function OrcaBreachStage() {
  return (
    <div className="ipdc-bg-orca-stage" aria-hidden="true">
      {/* Frozen sun & sky */}
      <div className="ipdc-bg-sunrise">
        <div className="ipdc-sunrise-sky" />
        <div className="ipdc-sunrise-horizon-haze" />
        <div className="ipdc-sunrise-sun" />
      </div>

      {/* Animated distant & mid-ground ocean water */}
      <OceanWaterCanvas
        src={oceanBack}
        layer="back"
        className="ipdc-bg-ocean-back"
      />

      {/* Completely frozen leaping orca */}
      <div className="ipdc-bg-orca-wrap">
        <img
          src={orcaLeaping}
          alt=""
          className="ipdc-bg-orca-img"
          draggable={false}
        />
      </div>

      {/* Animated foreground ocean water */}
      <OceanWaterCanvas
        src={oceanFront}
        layer="front"
        className="ipdc-bg-ocean-front"
      />
    </div>
  );
}

export default memo(OrcaBreachStage);
