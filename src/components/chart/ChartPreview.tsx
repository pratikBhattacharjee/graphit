'use client'

import { useRef, useEffect } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  BarController,
  LineController,
  PieController,
  DoughnutController,
  ScatterController,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import type { Chart } from 'chart.js'
import { chartSpecToChartJS } from '@/lib/chart/chartAdapter'
import type { ChartSpec } from '@/lib/schema/chartSchema'

// Register Chart.js components and controllers
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  BarController,
  LineController,
  PieController,
  DoughnutController,
  ScatterController,
  Title,
  Tooltip,
  Legend
)

interface ChartPreviewProps {
  spec: ChartSpec | null | undefined
}

export default function ChartPreview({ spec }: ChartPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const chartInstanceRef = useRef<Chart | null>(null)

  useEffect(() => {
    console.log('ChartPreview received spec:', spec)
    
    if (!spec || !canvasRef.current) {
      console.log('ChartPreview: No spec or canvas', { spec, canvas: canvasRef.current })
      return
    }

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    if (!ctx) {
      console.error('Failed to get canvas context')
      return
    }

    // Destroy existing chart instance before creating a new one
    if (chartInstanceRef.current) {
      console.log('Destroying existing chart...')
      chartInstanceRef.current.destroy()
      chartInstanceRef.current = null
    }

    try {
      console.log('Converting spec to Chart.js config...')
      const config = chartSpecToChartJS(spec)
      console.log('Chart.js config:', config)

      console.log('Creating Chart.js instance...')
      chartInstanceRef.current = new ChartJS(ctx, config)
      console.log('Chart created successfully!')
    } catch (error) {
      console.error('Failed to create chart:', error)
    }

    // Cleanup function: destroy chart on unmount or before re-render
    return () => {
      if (chartInstanceRef.current) {
        console.log('Cleanup: Destroying chart...')
        chartInstanceRef.current.destroy()
        chartInstanceRef.current = null
      }
    }
  }, [spec])

  if (!spec) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '400px',
          color: '#9ca3af',
          fontSize: '14px',
        }}
      >
        No chart data available
      </div>
    )
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <canvas ref={canvasRef} />
    </div>
  )
}

