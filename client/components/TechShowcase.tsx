import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface Technology {
  name: string;
  icon: string;
  description: string;
  color: string;
  category: string;
  level: number;
}

const technologies: Technology[] = [
  { name: 'React', icon: '⚛️', description: 'Bibliothèque JavaScript pour UI', color: 'from-cyan-500 to-blue-500', category: 'Frontend', level: 95 },
  { name: 'Node.js', icon: '🟢', description: 'Runtime JavaScript côté serveur', color: 'from-green-500 to-emerald-500', category: 'Backend', level: 90 },
  { name: 'TypeScript', icon: '🔷', description: 'JavaScript avec typage statique', color: 'from-blue-500 to-indigo-500', category: 'Language', level: 85 },
  { name: 'Next.js', icon: '▲', description: 'Framework React full-stack', color: 'from-gray-500 to-slate-500', category: 'Framework', level: 88 },
  { name: 'React Native', icon: '📱', description: 'Développement mobile cross-platform', color: 'from-purple-500 to-pink-500', category: 'Mobile', level: 82 },
  { name: 'Vue.js', icon: '💚', description: 'Framework JavaScript progressif', color: 'from-green-400 to-cyan-400', category: 'Frontend', level: 78 },
  { name: 'Angular', icon: '🅰️', description: 'Framework TypeScript enterprise', color: 'from-red-500 to-orange-500', category: 'Frontend', level: 75 },
  { name: 'Nest.js', icon: '🦅', description: 'Framework Node.js scalable', color: 'from-pink-500 to-rose-500', category: 'Backend', level: 80 }
];

const categories = ['All', 'Frontend', 'Backend', 'Framework', 'Mobile', 'Language'];

export function TechShowcase() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  const filteredTechnologies = selectedCategory === 'All' 
    ? technologies 
    : technologies.filter(tech => tech.category === selectedCategory);

  return (
    <div className="space-y-8">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 justify-center">
        {categories.map((category) => (
          <Badge
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            className={cn(
              "cursor-pointer transition-all duration-300 hover:scale-105",
              selectedCategory === category 
                ? "bg-primary text-primary-foreground shadow-lg" 
                : "hover:bg-primary/10"
            )}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </Badge>
        ))}
      </div>

      {/* Technologies Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filteredTechnologies.map((tech, index) => (
          <Card
            key={tech.name}
            className={cn(
              "group cursor-pointer transition-all duration-500 border-0 glass backdrop-blur-xl",
              "hover:scale-105 hover:shadow-2xl",
              hoveredTech === tech.name && "ring-2 ring-primary/50"
            )}
            style={{ animationDelay: `${index * 100}ms` }}
            onMouseEnter={() => setHoveredTech(tech.name)}
            onMouseLeave={() => setHoveredTech(null)}
          >
            <CardContent className="p-6 text-center relative overflow-hidden">
              {/* Background Gradient */}
              <div className={cn(
                "absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500",
                "bg-gradient-to-br", tech.color
              )} />
              
              {/* Content */}
              <div className="relative z-10 space-y-4">
                <div className="text-4xl group-hover:scale-125 transition-all duration-300 animate-float">
                  {tech.icon}
                </div>
                
                <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                  {tech.name}
                </h3>
                
                <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  {tech.description}
                </p>
                
                {/* Skill Level */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>Expertise</span>
                    <span>{tech.level}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className={cn(
                        "h-2 rounded-full transition-all duration-1000 ease-out",
                        "bg-gradient-to-r", tech.color
                      )}
                      style={{ width: hoveredTech === tech.name ? `${tech.level}%` : '0%' }}
                    />
                  </div>
                </div>
                
                {/* Category Badge */}
                <Badge variant="outline" className="text-xs">
                  {tech.category}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
