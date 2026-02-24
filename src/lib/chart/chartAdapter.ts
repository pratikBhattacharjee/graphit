import type {
  ChartConfiguration,
  ChartType,
  ChartData,
  ChartOptions,
} from 'chart.js'
import type { ChartSpec } from '@/lib/schema/chartSchema'

interface ColorPalette {
  backgrounds: string[]
  borders: string[]
}

const COLOR_PALETTES: Record<string, ColorPalette> = {
  professional: {
    backgrounds: [
      'rgba(54, 162, 235, 0.7)',
      'rgba(75, 192, 192, 0.7)',
      'rgba(153, 102, 255, 0.7)',
      'rgba(255, 159, 64, 0.7)',
      'rgba(255, 99, 132, 0.7)',
      'rgba(255, 206, 86, 0.7)',
      'rgba(201, 203, 207, 0.7)',
      'rgba(83, 102, 255, 0.7)',
    ],
    borders: [
      'rgba(54, 162, 235, 1)',
      'rgba(75, 192, 192, 1)',
      'rgba(153, 102, 255, 1)',
      'rgba(255, 159, 64, 1)',
      'rgba(255, 99, 132, 1)',
      'rgba(255, 206, 86, 1)',
      'rgba(201, 203, 207, 1)',
      'rgba(83, 102, 255, 1)',
    ],
  },
  minimal: {
    backgrounds: [
      'rgba(100, 116, 139, 0.6)',
      'rgba(148, 163, 184, 0.6)',
      'rgba(71, 85, 105, 0.6)',
      'rgba(51, 65, 85, 0.6)',
      'rgba(30, 41, 59, 0.6)',
      'rgba(15, 23, 42, 0.6)',
    ],
    borders: [
      'rgba(100, 116, 139, 1)',
      'rgba(148, 163, 184, 1)',
      'rgba(71, 85, 105, 1)',
      'rgba(51, 65, 85, 1)',
      'rgba(30, 41, 59, 1)',
      'rgba(15, 23, 42, 1)',
    ],
  },
  bold: {
    backgrounds: [
      'rgba(239, 68, 68, 0.8)',
      'rgba(59, 130, 246, 0.8)',
      'rgba(34, 197, 94, 0.8)',
      'rgba(251, 146, 60, 0.8)',
      'rgba(168, 85, 247, 0.8)',
      'rgba(236, 72, 153, 0.8)',
      'rgba(14, 165, 233, 0.8)',
      'rgba(234, 179, 8, 0.8)',
    ],
    borders: [
      'rgba(239, 68, 68, 1)',
      'rgba(59, 130, 246, 1)',
      'rgba(34, 197, 94, 1)',
      'rgba(251, 146, 60, 1)',
      'rgba(168, 85, 247, 1)',
      'rgba(236, 72, 153, 1)',
      'rgba(14, 165, 233, 1)',
      'rgba(234, 179, 8, 1)',
    ],
  },
}

function getColorPalette(theme?: string): ColorPalette {
  return COLOR_PALETTES[theme || 'professional'] || COLOR_PALETTES.professional
}

function buildChartData(spec: ChartSpec): ChartData {
  const palette = getColorPalette(spec.style?.theme)
  const isPieType = spec.chartType === 'pie' || spec.chartType === 'doughnut'

  const datasets = spec.datasets.map((dataset, index) => {
    const colorIndex = index % palette.backgrounds.length

    if (isPieType) {
      // For pie/doughnut, use different colors for each data point
      const dataLength = Array.isArray(dataset.data) ? dataset.data.length : 0
      return {
        label: dataset.label,
        data: dataset.data as number[],
        backgroundColor: palette.backgrounds.slice(0, dataLength),
        borderColor: palette.borders.slice(0, dataLength),
        borderWidth: 2,
      }
    }

    // For other chart types, use one color per dataset
    return {
      label: dataset.label,
      data: dataset.data as any,
      backgroundColor: palette.backgrounds[colorIndex],
      borderColor: palette.borders[colorIndex],
      borderWidth: 2,
      tension: spec.chartType === 'line' ? 0.3 : undefined,
    }
  })

  return {
    labels: spec.xAxis?.values,
    datasets,
  }
}

function buildChartOptions(spec: ChartSpec): ChartOptions {
  const showLegend = spec.style?.legend ?? true
  const showGrid = spec.style?.grid ?? true
  const hasAxes = spec.chartType !== 'pie' && spec.chartType !== 'doughnut'

  const subtitle = spec.subtitle
    ? {
        display: true,
        text: spec.subtitle,
        font: { size: 13 },
        color: '#6b7280',
      }
    : undefined

  const options: ChartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      title: {
        display: true,
        text: spec.title,
        font: { size: 18, weight: 'bold' },
        padding: { top: 10, bottom: subtitle ? 5 : 20 },
      },
      subtitle,
      legend: {
        display: showLegend,
        position: 'top',
        labels: {
          padding: 15,
          font: { size: 12 },
          usePointStyle: true,
        },
      },
      tooltip: {
        enabled: true,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        cornerRadius: 6,
        titleFont: { size: 13, weight: 'bold' },
        bodyFont: { size: 12 },
      },
    },
  }

  if (hasAxes) {
    options.scales = {
      x: {
        title: spec.xAxis?.label
          ? {
              display: true,
              text: spec.xAxis.label,
              font: { size: 13, weight: 'bold' },
              padding: { top: 10 },
            }
          : undefined,
        grid: {
          display: showGrid,
          color: 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          font: { size: 11 },
        },
      },
      y: {
        title: spec.yAxis?.label
          ? {
              display: true,
              text: spec.yAxis.label,
              font: { size: 13, weight: 'bold' },
              padding: { bottom: 10 },
            }
          : undefined,
        beginAtZero: true,
        grid: {
          display: showGrid,
          color: 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          font: { size: 11 },
        },
      },
    }
  }

  return options
}

export function chartSpecToChartJS(spec: ChartSpec): ChartConfiguration {
  return {
    type: spec.chartType as ChartType,
    data: buildChartData(spec),
    options: buildChartOptions(spec),
  }
}





