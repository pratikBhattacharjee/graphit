import { z } from 'zod'

export const ChartTypeEnum = z.enum([
  'bar',
  'line',
  'pie',
  'doughnut',
  'scatter',
])

const DataPointSchema = z.object({
  x: z.number(),
  y: z.number(),
})

const DatasetSchema = z.object({
  label: z.string(),
  data: z.union([
    z.array(z.number()),
    z.array(DataPointSchema),
  ]),
})

const XAxisSchema = z.object({
  label: z.string(),
  values: z.array(z.string()),
})

const YAxisSchema = z.object({
  label: z.string(),
})

const StyleSchema = z.object({
  theme: z.enum(['professional', 'minimal', 'bold']),
  legend: z.boolean(),
  grid: z.boolean(),
})

export const ChartSpecSchema = z.object({
  chartType: ChartTypeEnum,
  title: z.string(),
  subtitle: z.string().optional(),
  xAxis: XAxisSchema.optional(),
  yAxis: YAxisSchema.optional(),
  datasets: z.array(DatasetSchema).min(1),
  style: StyleSchema.optional(),
})

export type ChartSpec = z.infer<typeof ChartSpecSchema>

