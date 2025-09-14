import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CallMetric } from './types'

interface CallMetricsProps {
  metrics: CallMetric[]
}

export default function CallMetrics({ metrics }: CallMetricsProps) {
  return (
    <Card className="rounded-3xl shadow-md lg:col-span-7 2xl:col-span-8">
      <CardHeader>
        <CardTitle className="text-3xl font-manrope font-bold">
          Call Metrics
        </CardTitle>
        <p className="!mt-2 text-sm font-bold text-gray-500">
          Overall calling performance
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="flex justify-between items-center space-x-3 p-6 border border-gray-200 rounded-[20px]"
            >
              <div className="flex flex-col justify-between h-full">
                <p className="text-base font-bold text-gray-600">
                  {metric.title}
                </p>
                <p className="text-2xl font-manrope font-bold text-gray-900">
                  {metric.value}
                </p>
              </div>
              <div className={`p-3 rounded-2xl ${metric.iconBg}`}>
                <metric.icon className={`h-8 w-8 ${metric.iconColor}`} />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}