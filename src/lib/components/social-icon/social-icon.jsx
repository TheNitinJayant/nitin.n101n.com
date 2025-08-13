import React from 'react'

import { getIconsMap } from "@/lib/data/react-icons-map";

function SocialIcon(props) {
    const {icon, size} = props;
    const REACT_ICONS_MAP = getIconsMap(size);
    const IconComponent = REACT_ICONS_MAP[icon];
  return (
    IconComponent
  )
}

export default SocialIcon