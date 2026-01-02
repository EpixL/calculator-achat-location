import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    Legend,
} from "recharts";
import { Card } from "./ui/Card";
import type { MonthlyData } from "../lib/calculator";

interface WealthChartProps {
    data: MonthlyData[];
}

export function WealthChart({ data }: WealthChartProps) {
    // Aggregate data by year (take the last month of each year)
    const yearlyData = data.filter((d) => d.month % 12 === 0);

    const formatCurrency = (value: number) =>
        new Intl.NumberFormat("fr-FR", {
            style: "currency",
            currency: "EUR",
            maximumFractionDigits: 0,
            notation: "compact",
            compactDisplay: "short"
        }).format(value);

    const formatTooltipCurrency = (value: number) =>
        new Intl.NumberFormat("fr-FR", {
            style: "currency",
            currency: "EUR",
            maximumFractionDigits: 0,
        }).format(value);

    return (
        <Card className="h-[400px] flex flex-col">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Évolution du Patrimoine Net
            </h3>
            <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                        data={yearlyData}
                        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                        <XAxis
                            dataKey="year"
                            stroke="#9ca3af"
                            tickMargin={10}
                        />
                        <YAxis
                            stroke="#9ca3af"
                            tickFormatter={formatCurrency}
                            width={60}
                        />
                        <Tooltip
                            formatter={(value: any) => [formatTooltipCurrency(Number(value) || 0), ""]}
                            labelFormatter={(label) => `Année ${label}`}
                            contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
                        />
                        <Legend verticalAlign="top" height={36} />
                        <Line
                            name="Achat (Résidence Principale)"
                            type="monotone"
                            dataKey="patrimoineA"
                            stroke="#2563eb"
                            strokeWidth={3}
                            dot={false}
                            activeDot={{ r: 6 }}
                        />
                        <Line
                            name="Location + Épargne"
                            type="monotone"
                            dataKey="patrimoineB"
                            stroke="#ea580c"
                            strokeWidth={3}
                            dot={false}
                            activeDot={{ r: 6 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
}
