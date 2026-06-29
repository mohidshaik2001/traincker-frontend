import React from 'react'

interface ContainerProps {
    children: React.ReactNode,
    className?: string
}
function Container({children,className}: ContainerProps) {
  return (
    <div className={`w-screen max-w-7xl mx-auto py-4  ${className}`}>
        {children}

    </div>
  )
}

export default Container