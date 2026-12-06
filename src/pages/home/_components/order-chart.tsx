import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { orderCurrency } from '@/utils/order'
import { usePageContext } from '../_context'

const dateLabel = (date: string) =>
  new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    timeZone: 'Asia/Jakarta',
  }).format(new Date(`${date}T00:00:00+07:00`))
const compact = new Intl.NumberFormat('id-ID', {
  notation: 'compact',
  maximumFractionDigits: 1,
})
const chartConfig = {
  orders: { label: 'Pesanan', color: 'var(--primary)' },
  revenue: { label: 'Pendapatan', color: 'var(--primary)' },
}

const OrderChart = () => {
  const { data, metric, changeFilter } = usePageContext()
  if (!data) return null
  const hasValues = data.daily.some((day) => day[metric] > 0)
  return (
    <Card className="min-w-0 gap-4 shadow-none">
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <CardTitle>
              <h2>Aktivitas toko</h2>
            </CardTitle>
            <CardDescription className="mt-2">
              Tren harian dalam waktu Indonesia Barat.
            </CardDescription>
          </div>
          <div className="flex gap-1" role="group" aria-label="Data grafik">
            <Button
              className="min-h-11"
              variant={metric === 'orders' ? 'secondary' : 'ghost'}
              aria-pressed={metric === 'orders'}
              onClick={() => changeFilter('metric', 'orders')}
            >
              Pesanan
            </Button>
            <Button
              className="min-h-11"
              variant={metric === 'revenue' ? 'secondary' : 'ghost'}
              aria-pressed={metric === 'revenue'}
              onClick={() => changeFilter('metric', 'revenue')}
            >
              Pendapatan
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {!hasValues && (
          <p className="mb-4 text-sm text-muted-foreground">
            Belum ada{' '}
            {metric === 'orders' ? 'pesanan' : 'pembayaran terkonfirmasi'} pada
            periode ini.
          </p>
        )}
        <ChartContainer
          config={chartConfig}
          className="h-64 w-full aspect-auto"
          aria-label={`Grafik ${metric === 'orders' ? 'pesanan' : 'pendapatan'} harian`}
        >
          <BarChart
            accessibilityLayer
            data={data.daily}
            margin={{ top: 12, right: 8, left: 0, bottom: 0 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickFormatter={dateLabel}
              tickLine={false}
              axisLine={false}
              minTickGap={32}
              tickMargin={10}
            />
            <YAxis
              tickFormatter={(value) => compact.format(Number(value))}
              allowDecimals={false}
              tickLine={false}
              axisLine={false}
              width={48}
              domain={[0, 'auto']}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(label) => dateLabel(String(label))}
                  formatter={(value) => (
                    <span className="font-semibold tabular-nums">
                      {metric === 'revenue'
                        ? orderCurrency(Number(value))
                        : `${value} pesanan`}
                    </span>
                  )}
                />
              }
            />
            <Bar
              dataKey={metric}
              fill={`var(--color-${metric})`}
              radius={[4, 4, 0, 0]}
              maxBarSize={40}
              isAnimationActive={false}
            />
          </BarChart>
        </ChartContainer>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          Pesanan mengikuti tanggal dibuat, termasuk yang
          dibatalkan/kedaluwarsa. Pendapatan mengikuti tanggal konfirmasi bayar,
          tanpa ongkir dan kode unik; pesanan yang dibatalkan tidak dihitung.
        </p>
        <details className="mt-4 text-sm">
          <summary className="min-h-11 content-center font-medium underline">
            Lihat data harian
          </summary>
          <Table aria-label="Data harian grafik">
            <TableHeader>
              <TableRow>
                <TableHead>Tanggal</TableHead>
                <TableHead className="text-right">Pesanan</TableHead>
                <TableHead className="text-right">Pendapatan</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.daily.map((day) => (
                <TableRow key={day.date}>
                  <TableCell>{dateLabel(day.date)}</TableCell>
                  <TableCell className="text-right">{day.orders}</TableCell>
                  <TableCell className="text-right">
                    {orderCurrency(day.revenue)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </details>
      </CardContent>
    </Card>
  )
}
export default OrderChart
