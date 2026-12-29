import {
  BookOpen,
  Compass,
  Cpu,
  Feather,
  FileText,
  Globe,
  Landmark,
  Languages,
  PenTool,
  Scale,
  ScrollText,
  Sigma,
  Type,
} from 'lucide-react';
import type { Subject } from '../types';

interface SubjectIconProps {
  iconKey: Subject['iconKey'];
  className?: string;
}

export function SubjectIcon({ iconKey, className = 'h-5 w-5' }: SubjectIconProps) {
  switch (iconKey) {
    case 'book-open':
      return <BookOpen className={className} />;
    case 'scroll':
      return <ScrollText className={className} />;
    case 'scale':
      return <Scale className={className} />;
    case 'languages':
      return <Languages className={className} />;
    case 'pen-tool':
      return <PenTool className={className} />;
    case 'feather':
      return <Feather className={className} />;
    case 'type':
      return <Type className={className} />;
    case 'globe':
      return <Globe className={className} />;
    case 'file-text':
      return <FileText className={className} />;
    case 'sigma':
      return <Sigma className={className} />;
    case 'landmark':
      return <Landmark className={className} />;
    case 'cpu':
      return <Cpu className={className} />;
    case 'compass':
      return <Compass className={className} />;
    default:
      return <BookOpen className={className} />;
  }
}
