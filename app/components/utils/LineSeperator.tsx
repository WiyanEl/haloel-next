'use client'

import React from "react"

const LineSeperator: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`w-full h-px bg-gray-300 ${className}`}></div>
  )
}

export default LineSeperator