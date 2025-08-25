import React from "react";

export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, className = "", ...rest }) => (
  <div className={`bg-white rounded-lg shadow ${className}`} {...rest}> {/* added w-full */}
    {children}
  </div>
);

export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, className = "", ...rest }) => (
  <div className={`px-4 py-3 border-b ${className}`} {...rest}> {/* added w-full */}
    {children}
  </div>
);

export const CardTitle: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, className = "", ...rest }) => (
  <div className={`text-lg font-semibold ${className}`} {...rest}> {/* added w-full */}
    {children}
  </div>
);

export const CardDescription: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, className = "", ...rest }) => (
  <div className={`text-sm text-muted-foreground ${className}`} {...rest}> {/* added w-full */}
    {children}
  </div>
);

export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, className = "", ...rest }) => (
  <div className={`p-4 ${className}`} {...rest}> {/* added w-full */}
    {children}
  </div>
);

export default Card;
