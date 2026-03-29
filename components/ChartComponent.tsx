'use client';

import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface ChartContainerProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export function ChartContainer({
  title,
  description,
  children,
  className,
}: ChartContainerProps) {
  return (
    <Card className={cn('', className)}>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
        {description && (
          <CardDescription>{description}</CardDescription>
        )}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

interface CorpusGrowthChartProps {
  data: Array<{
    year: number;
    age: number;
    corpus: number;
  }>;
  targetCorpus?: number;
  height?: number;
}

export function CorpusGrowthChart({
  data,
  targetCorpus,
  height = 300,
}: CorpusGrowthChartProps) {
  const formatYAxis = (value: number) => {
    if (value >= 10000000) return `${(value / 10000000).toFixed(1)}Cr`;
    if (value >= 100000) return `${(value / 100000).toFixed(0)}L`;
    return value.toLocaleString('en-IN');
  };

  const formatTooltip = (value: number) => {
    if (value >= 10000000) return `Rs ${(value / 10000000).toFixed(2)} Cr`;
    if (value >= 100000) return `Rs ${(value / 100000).toFixed(2)} L`;
    return `Rs ${value.toLocaleString('en-IN')}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
    >
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="corpusGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="oklch(0.55 0.15 160)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="oklch(0.55 0.15 160)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
          <XAxis
            dataKey="age"
            tickFormatter={(value) => `${value}y`}
            className="text-xs"
            tick={{ fill: 'oklch(0.5 0.02 60)' }}
          />
          <YAxis
            tickFormatter={formatYAxis}
            className="text-xs"
            tick={{ fill: 'oklch(0.5 0.02 60)' }}
          />
          <Tooltip
            formatter={(value: number) => [formatTooltip(value), 'Corpus']}
            labelFormatter={(label) => `Age: ${label}`}
            contentStyle={{
              backgroundColor: 'oklch(1 0 0)',
              border: '1px solid oklch(0.88 0.02 80)',
              borderRadius: '8px',
            }}
          />
          {targetCorpus && (
            <Line
              type="monotone"
              dataKey={() => targetCorpus}
              stroke="oklch(0.55 0.2 25)"
              strokeDasharray="5 5"
              strokeWidth={2}
              dot={false}
              name="Target"
            />
          )}
          <Area
            type="monotone"
            dataKey="corpus"
            stroke="oklch(0.55 0.15 160)"
            strokeWidth={2}
            fill="url(#corpusGradient)"
            name="Projected Corpus"
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

interface AllocationPieChartProps {
  data: Array<{
    name: string;
    value: number;
    color?: string;
  }>;
  height?: number;
}

const COLORS = [
  'oklch(0.55 0.15 160)',
  'oklch(0.65 0.12 200)',
  'oklch(0.7 0.15 80)',
  'oklch(0.6 0.18 30)',
  'oklch(0.5 0.1 280)',
];

export function AllocationPieChart({ data, height = 250 }: AllocationPieChartProps) {
  const filteredData = data.filter((item) => item.value > 0);

  if (filteredData.length === 0) {
    return (
      <div className="flex h-[250px] items-center justify-center text-muted-foreground">
        No investment data available
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
    >
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie
            data={filteredData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={2}
            dataKey="value"
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            labelLine={{ stroke: 'oklch(0.5 0.02 60)' }}
          >
            {filteredData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.color || COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number) => [
              `Rs ${value.toLocaleString('en-IN')}`,
              'Amount',
            ]}
            contentStyle={{
              backgroundColor: 'oklch(1 0 0)',
              border: '1px solid oklch(0.88 0.02 80)',
              borderRadius: '8px',
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

interface ScoreBreakdownChartProps {
  data: Array<{
    category: string;
    score: number;
    maxScore: number;
  }>;
  height?: number;
}

export function ScoreBreakdownChart({ data, height = 200 }: ScoreBreakdownChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
    >
      <ResponsiveContainer width="100%" height={height}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 5, right: 30, left: 80, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" className="stroke-border" horizontal={false} />
        <XAxis
          type="number"
          domain={[0, 'dataMax']}
          tick={{ fill: 'oklch(0.5 0.02 60)' }}
        />
        <YAxis
          type="category"
          dataKey="category"
          tick={{ fill: 'oklch(0.5 0.02 60)', fontSize: 12 }}
        />
        <Tooltip
          formatter={(value: number, name: string, props: { payload: { maxScore: number } }) => [
            `${value}/${props.payload.maxScore}`,
            'Score',
          ]}
          contentStyle={{
            backgroundColor: 'oklch(1 0 0)',
            border: '1px solid oklch(0.88 0.02 80)',
            borderRadius: '8px',
          }}
        />
        <Bar
          dataKey="score"
          fill="oklch(0.55 0.15 160)"
          radius={[0, 4, 4, 0]}
          barSize={20}
        />
      </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

interface TaxComparisonChartProps {
  oldRegime: number;
  newRegime: number;
  height?: number;
}

export function TaxComparisonChart({
  oldRegime,
  newRegime,
  height = 200,
}: TaxComparisonChartProps) {
  const data = [
    { name: 'Old Regime', tax: oldRegime, fill: 'oklch(0.6 0.18 30)' },
    { name: 'New Regime', tax: newRegime, fill: 'oklch(0.55 0.15 160)' },
  ];

  const formatValue = (value: number) => {
    if (value >= 100000) return `${(value / 100000).toFixed(1)}L`;
    return value.toLocaleString('en-IN');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
    >
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
        <XAxis dataKey="name" tick={{ fill: 'oklch(0.5 0.02 60)' }} />
        <YAxis tickFormatter={formatValue} tick={{ fill: 'oklch(0.5 0.02 60)' }} />
        <Tooltip
          formatter={(value: number) => [`Rs ${value.toLocaleString('en-IN')}`, 'Tax']}
          contentStyle={{
            backgroundColor: 'oklch(1 0 0)',
            border: '1px solid oklch(0.88 0.02 80)',
            borderRadius: '8px',
          }}
        />
        <Bar dataKey="tax" radius={[4, 4, 0, 0]} barSize={60}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Bar>
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
