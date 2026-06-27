import { useState } from 'react';
import { motion } from 'framer-motion';

const Card3D = ({ 
  children, 
  className = '', 
  ...props 
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className={`relative rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#161b22] shadow-md transition-all duration-300 ${className}`}
      whileHover={{
        y: -6,
        boxShadow: '0 15px 30px rgba(0, 0, 0, 0.15)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    >
      {children}
      
      {/* Subtle hover gradient for premium feeling */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at 50% 50%, 
            rgba(45, 226, 230, 0.08) 0%, 
            transparent 70%)`,
          opacity: isHovered ? 1 : 0,
        }}
      />
    </motion.div>
  );
};

// Enhanced card with flat content
const Enhanced3DCard = ({ 
  title, 
  description, 
  icon: Icon, 
  gradient, 
  children,
  className = '',
  onClick,
  ...props 
}) => {
  return (
    <Card3D 
      className={`cursor-pointer group ${className}`}
      onClick={onClick}
      {...props}
    >
      <div className={`relative h-full p-6 bg-gradient-to-br ${gradient} border border-white/10 backdrop-blur-sm`}>
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-br from-white via-transparent to-transparent" />
          <div className="absolute inset-0" style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 2px,
              rgba(255,255,255,0.03) 2px,
              rgba(255,255,255,0.03) 4px
            )`
          }} />
        </div>
        
        {/* Content */}
        <div className="relative z-10 h-full flex flex-col">
          {/* Icon */}
          {Icon && (
            <div className="mb-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm border border-white/30">
                <Icon className="text-2xl text-white drop-shadow-lg" />
              </div>
            </div>
          )}
          
          {/* Title */}
          {title && (
            <h3 className="text-xl font-bold text-white mb-2 drop-shadow-lg">
              {title}
            </h3>
          )}
          
          {/* Description */}
          {description && (
            <p className="text-white/80 text-sm leading-relaxed flex-1">
              {description}
            </p>
          )}
          
          {/* Custom children content */}
          {children && (
            <div>
              {children}
            </div>
          )}
          
          {/* Hover indicator */}
          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-white" />
            </div>
          </div>
        </div>
      </div>
    </Card3D>
  );
};

// Static container (no rotation/translation)
const Floating3DElement = ({ children, className = '', ...props }) => {
  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
};

export { Card3D, Enhanced3DCard, Floating3DElement };