import {
  FaPython,
  FaDatabase,
  FaPuzzlePiece,
  FaBrain,
  FaBriefcase,
} from "react-icons/fa";
import { SiTableau } from "react-icons/si";
import {
  TbTable,
  TbChartBar,
  TbChartInfographic,
  TbMathFunction,
} from "react-icons/tb";
import { MdTravelExplore } from "react-icons/md";

export const technicalSkills = [
  { name: "Python", icon: <FaPython className="text-[#3776AB]" /> },
  { name: "Excel", icon: <TbTable className="text-[#217346]" /> },
  { name: "Power BI", icon: <TbChartBar className="text-[#F2C811]" /> },
  { name: "Tableau", icon: <SiTableau className="text-[#E97627]" /> },
  { name: "SQL", icon: <FaDatabase className="text-[#336791]" /> },
];

export const analyticalSkills = [
  {
    name: "Data Interpretation",
    icon: <TbChartInfographic className="text-[#0EA5E9]" />,
  },
  {
    name: "Problem Solving",
    icon: <FaPuzzlePiece className="text-[#8B5CF6]" />,
  },
  {
    name: "Statistical Analysis",
    icon: <TbMathFunction className="text-[#10B981]" />,
  },
  {
    name: "Critical Thinking",
    icon: <FaBrain className="text-[#F59E0B]" />,
  },
  {
    name: "Business Research",
    icon: <MdTravelExplore className="text-[#6366F1]" />,
  },
];
