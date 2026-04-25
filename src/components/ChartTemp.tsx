import { LineChart } from '@mui/x-charts/LineChart';

type ChartTempProps = {
    temps?: number[];
};

export default function ChartTemp({ temps = [] }: ChartTempProps) {
    if (temps.length === 0) return null;

    const chartWidth = 800;
    const chartHeight = 150;
    const padding = 20;

    const minTemp = Math.min(...temps);
    const maxTemp = Math.max(...temps);

    const points = temps.map((temp, index) => {
        const x =
            temps.length === 1
                ? chartWidth / 2
                : padding +
                (index * (chartWidth - padding * 2)) / (temps.length - 1);

        const y =
            chartHeight -
            padding -
            ((temp - minTemp) / (maxTemp - minTemp || 1)) *
            (chartHeight - padding * 2);

        return { x, y };
    });

    const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(" ");

    return (
        <div className="chart-temp-wrapper">
            <LineChart
                style={{opacity: "0.23"}}
                xAxis={[{ data: temps, scaleType: "point", position: "none"}]}
                yAxis={[{ position: "none" }]}
                axisHighlight={{y: "none", x: "none"}}
                grid={{ vertical: false, horizontal: false }}
                series={[
                    {
                        data: temps,
                        area: true,
                        color: "white", // линият
                    },
                ]}
                height={300}
            >
                <defs>
                    <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="white" stopOpacity="0.1" />
                        <stop offset="100%" stopColor="white" stopOpacity="0.05" />
                    </linearGradient>
                </defs>
            </LineChart>
        </div>
    );
}