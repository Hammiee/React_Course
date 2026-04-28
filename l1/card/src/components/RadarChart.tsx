import './RadarChart.css'
import {Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, type BaseTickContentProps,} from "recharts";

export type Skill = {
    name: string;
    level: 1 | 2 | 3 | 4 | 5;
};

export type SkillsRadarChartProps = {
    skills: Skill[];
};

const CustomTick = (props: BaseTickContentProps & {cx?: number} & {cy?: number}) => {
    const { x, y, payload, cx, cy } = props;

    const xNumber= Number(x);
    const yNumber = Number(y);

    //direction vector from center to label
    const dx = xNumber - cx!;
    const dy = yNumber - cy!;

    //length of vector
    const length = Math.sqrt(dx * dx + dy * dy);

    //normalize and extend outward
    const offset = 27;
    const newX = xNumber + (dx / length) * 2. *offset;
    const newY = yNumber + (dy / length) * 0.5 * offset;

    return (
        <g transform={`translate(${newX},${newY})`}>
            <foreignObject x={-45} y={-12} width={90} height={24}>
                <div className="skillbox">
                    {payload.value}
                </div>
            </foreignObject>
        </g>
    );
};

function SkillsRadarChart({skills}: SkillsRadarChartProps){
    return (
        <div style={{ width: "100%", height: 200 }}>
            <ResponsiveContainer>
                <RadarChart data = {skills} outerRadius="65%">
                    <PolarGrid />
                    <PolarAngleAxis
                        dataKey = "name"
                        tick = {(props) => <CustomTick {...props} />}
                    />
                    <PolarRadiusAxis domain = {[0, 5]} tick = {false} axisLine = {false} />
                    <Radar
                        name = "Skills"
                        dataKey = "level"
                        stroke = "#7b0080"
                        fill = "#7b0080"
                        fillOpacity = {0.6}
                    />
                </RadarChart>
            </ResponsiveContainer>
        </div>
    )
}

export default SkillsRadarChart;