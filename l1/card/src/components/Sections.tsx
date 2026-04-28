import './Sections.css'

import SkillsRadarChart from './RadarChart'
import type {Skill} from './RadarChart';

import TextBox from './About';

type AboutSection = {
    type: "about";
    title: string;
    info: string;
};

type RadarSection = {
    type: "skills";
    title: string;
    skills: Skill[];
};

type Section = AboutSection | RadarSection;

function SectionsBox (props: Section){
    return(
        <div>
            <h1 className="info">{props.title}</h1>
            {props.type === "about" && (
                <TextBox text={props.info} />
            )}

            {props.type === "skills" && (
                <SkillsRadarChart skills={props.skills} />
            )}
        </div>
    )
}

export default SectionsBox;