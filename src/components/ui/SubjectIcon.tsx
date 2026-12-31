import { Atom, BookOpen, Braces, Calculator, CircuitBoard, Cog, FlaskConical, Landmark, RadioTower, Zap } from 'lucide-react';

const disciplines = [
  { pattern: /math|calculus|statistic|algebra/i, icon: Calculator, color: '#7c63fa' },
  { pattern: /physic|quantum|optics/i, icon: Atom, color: '#338aff' },
  { pattern: /chem|material|environment|biolog/i, icon: FlaskConical, color: '#10b981' },
  { pattern: /electronic|digital|microprocessor|circuit/i, icon: CircuitBoard, color: '#0eb5ac' },
  { pattern: /electrical|power|energy/i, icon: Zap, color: '#e89513' },
  { pattern: /communication|network|signal/i, icon: RadioTower, color: '#da59af' },
  { pattern: /computer|program|python|data|software|algorithm|machine learning|operating system/i, icon: Braces, color: '#008bd0' },
  { pattern: /civil|transport|structur|survey|concrete|steel/i, icon: Landmark, color: '#e96d37' },
  { pattern: /machine|mechanic|thermal|thermo|manufactur|fluid/i, icon: Cog, color: '#8861e7' }
];

export function SubjectIcon({ name }: { name: string }) {
  const { icon: Icon, color } = disciplines.find(d => d.pattern.test(name)) ??
    { icon: BookOpen, color: '#6479e5' };
  return (
    <span aria-hidden="true" className="discipline" style={{ color }}>
      <Icon size={22} strokeWidth={1.8} />
    </span>
  );
}
