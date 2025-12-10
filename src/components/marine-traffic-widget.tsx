
"use client";

import React from 'react';

function MarineTrafficWidget() {
  return (
    <div style={{ height: '100%', width: '100%' }}>
      <iframe
        name="marinetraffic"
        id="marinetraffic"
        src="https://www.marinetraffic.com/en/ais/home/centerx:-12.0/centery:25.0/zoom:3/embed"
        frameBorder="0"
        scrolling="no"
        style={{ width: '100%', height: '100%', border: '0' }}
      ></iframe>
    </div>
  );
}

export default React.memo(MarineTrafficWidget);
