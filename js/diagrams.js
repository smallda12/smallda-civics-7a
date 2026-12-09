// 公民 1 上全冊 6 課互動模擬器與會考向量配圖路由
import { mountC1Sim, getC1ExamSvg } from "./sims-c1.js";
import { mountC2Sim, getC2ExamSvg } from "./sims-c2.js";
import { mountC3Sim, getC3ExamSvg } from "./sims-c3.js";
import { mountC4Sim, getC4ExamSvg } from "./sims-c4.js";
import { mountC5Sim, getC5ExamSvg } from "./sims-c5.js";
import { mountC6Sim, getC6ExamSvg } from "./sims-c6.js";

export function mountSimulator(container, type) {
  if (!container || !type) return;
  if (type.startsWith("c1-")) mountC1Sim(container, type);
  else if (type.startsWith("c2-")) mountC2Sim(container, type);
  else if (type.startsWith("c3-")) mountC3Sim(container, type);
  else if (type.startsWith("c4-")) mountC4Sim(container, type);
  else if (type.startsWith("c5-")) mountC5Sim(container, type);
  else if (type.startsWith("c6-")) mountC6Sim(container, type);
}

export function getExamSvg(type) {
  if (!type) return "";
  if (type.startsWith("examC1_")) return getC1ExamSvg(type);
  if (type.startsWith("examC2_")) return getC2ExamSvg(type);
  if (type.startsWith("examC3_")) return getC3ExamSvg(type);
  if (type.startsWith("examC4_")) return getC4ExamSvg(type);
  if (type.startsWith("examC5_")) return getC5ExamSvg(type);
  if (type.startsWith("examC6_")) return getC6ExamSvg(type);
  return "";
}
