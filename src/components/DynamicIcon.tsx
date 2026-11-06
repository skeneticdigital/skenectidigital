import React from 'react';
import * as Icons from 'lucide-react';

interface DynamicIconProps extends React.SVGProps<SVGSVGElement> {
  name: string;
  size?: number;
  className?: string;
}

export const DynamicIcon: React.FC<DynamicIconProps> = ({ name, size = 20, className = '', ...props }) => {
  // @ts-expect-error - indexing dynamic icons
  const LucideIcon = Icons[name] || Icons.Code;
  return <LucideIcon size={size} className={className} {...props} />;
};
