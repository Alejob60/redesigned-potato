// Componentes UI básicos para el dashboard Orbital Prime

// Button Component
export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  disabled = false,
  onClick,
  className = ''
}: {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}) => {
  const baseClasses = "font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200";
  
  const variantClasses = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 shadow-sm hover:shadow-md",
    secondary: "bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500",
    outline: "border border-gray-300 bg-transparent hover:bg-gray-50 text-gray-700 focus:ring-blue-500",
    ghost: "hover:bg-gray-100 text-gray-700 focus:ring-gray-500"
  };
  
  const sizeClasses = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg"
  };
  
  const disabledClasses = disabled ? "opacity-50 cursor-not-allowed" : "";
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${disabledClasses} ${className}`;
  
  return (
    <button
      className={classes}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

// Card Component
export const Card = ({ 
  children, 
  title, 
  className = '' 
}: {
  children: React.ReactNode;
  title?: string;
  className?: string;
}) => {
  return (
    <div className={`bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden ${className}`}>
      {title && (
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        </div>
      )}
      <div className="p-6">
        {children}
      </div>
    </div>
  );
};

// Camera Grid Component
export const CameraGrid = ({ 
  cameras,
  onCameraSelect
}: {
  cameras: any[];
  onCameraSelect?: (camera: any) => void;
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {cameras.map((camera) => (
        <Card 
          key={camera.id} 
          className="cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => onCameraSelect?.(camera)}
        >
          <div className="aspect-video bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
            <div className="text-gray-500">📷</div>
          </div>
          <h4 className="font-medium text-gray-900 mb-2">{camera.name}</h4>
          <div className="flex items-center text-sm text-gray-500">
            <span className={`inline-block w-2 h-2 rounded-full mr-2 ${
              camera.status === 'online' ? 'bg-green-500' : 
              camera.status === 'offline' ? 'bg-red-500' : 'bg-yellow-500'
            }`}></span>
            {camera.status}
          </div>
        </Card>
      ))}
    </div>
  );
};

// Metrics Panel Component
export const MetricsPanel = ({ metrics }: { metrics: any }) => {
  const metricItems = [
    { label: 'Cámaras Activas', value: metrics.activeCameras, icon: '📹' },
    { label: 'Detecciones Hoy', value: metrics.detectionsToday, icon: '🔍' },
    { label: 'CPU Usage', value: `${metrics.cpuUsage}%`, icon: '💻' },
    { label: 'Memoria', value: `${metrics.memoryUsage}%`, icon: '💾' }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {metricItems.map((item, index) => (
        <Card key={index} className="text-center">
          <div className="text-2xl mb-2">{item.icon}</div>
          <div className="text-2xl font-bold text-gray-900">{item.value}</div>
          <div className="text-sm text-gray-500">{item.label}</div>
        </Card>
      ))}
    </div>
  );
};

// Status Indicator Component
export const StatusIndicator = ({ status }: { status: 'online' | 'offline' | 'warning' }) => {
  const statusConfig = {
    online: { color: 'bg-green-500', text: 'Online' },
    offline: { color: 'bg-red-500', text: 'Offline' },
    warning: { color: 'bg-yellow-500', text: 'Warning' }
  };

  const config = statusConfig[status];

  return (
    <div className="flex items-center">
      <span className={`inline-block w-3 h-3 rounded-full ${config.color} mr-2`}></span>
      <span className="text-sm font-medium">{config.text}</span>
    </div>
  );
};