#!/usr/bin/env node
/* =====================================================================
   build_sheet.js —— 玄枢号 3D 结构工程图(图纸版面)生成器
   读取 views/ 下由 GitHub Pages 实时渲染采集的多视角 PNG,
   以内嵌 base64 方式合成自包含 SVG 图纸 ship_engineering_drawing.svg。
   用法:node build_sheet.js
===================================================================== */
"use strict";
const fs = require("fs");

function b64(p){return fs.readFileSync(p).toString("base64");}

const LEGEND=[
 ["主居住环","R105 m 环面,旋转 2.9 rpm ≈ 1 g"],
 ["旋转重力甲板","环内两层甲板 + 中央走廊"],
 ["辐条通道","4×加压通道,含电梯与管线"],
 ["对接鼻锥","锥段 40 m,内含自动对接机构"],
 ["聚变反应舱","氦-3 聚变堆 + 3 道约束环"],
 ["燃料罐","4×圆柱罐,径向均布"],
 ["乘员舱段","2×居住/医疗工作舱段"],
 ["辐射屏蔽层","水层/聚乙烯,环+毂双层"],
 ["散热器板","2×白陶瓷辐射板 55×80 m"],
 ["引擎舱","4×聚变等离子体主引擎"]];

const FIGS=[
 {file:"views/v02_iso_rear.png",    x:20,  y:90,  cap:"FIG.1 外观轴测 · 后侧 3/4(引擎辉光 / 吸积盘底部暖光)"},
 {file:"views/v07_section_lbl.png", x:800, y:90,  cap:"FIG.2 结构剖视轴测 · 移除 Y>0 半区(橙色实体切口,10 处中文标注)"},
 {file:"views/v09_exploded.png",    x:20,  y:650, cap:"FIG.3 爆炸视图 · 环组/鼻锥组/引擎组/散热器沿各自轴线分离(可拆解)"},
 {file:"views/v11_wireframe.png",   x:800, y:650, cap:"FIG.4 线框模式 · 全 45 部件拓扑(剖切关闭)"}];

let S = '<?xml version="1.0" encoding="UTF-8"?>\n';
S += '<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1200" viewBox="0 0 1920 1200" font-family="ui-monospace,Menlo,Consolas,monospace">';
S += '<rect width="1920" height="1200" fill="#0a0f18"/>';
/* 图框 */
S += '<rect x="8" y="8" width="1904" height="1184" fill="none" stroke="#2c4a68" stroke-width="2"/>';
S += '<rect x="14" y="14" width="1892" height="1172" fill="none" stroke="#1a2a3a" stroke-width="1"/>';
/* 标题栏头部 */
S += '<text x="30" y="52" fill="#dce8f4" font-size="26" letter-spacing="4">玄枢号 XUANSHU-1 · 3D 结构工程图</text>';
S += '<text x="30" y="74" fill="#6c8098" font-size="13">原创环形星际飞船 · 多视角实时渲染合成 · 含可拆解内部结构(剖视 / 爆炸 / 线框)</text>';
S += '<text x="1560" y="46" fill="#8fa6bf" font-size="13">图号 XSHU-ENG-001</text>';
S += '<text x="1560" y="66" fill="#8fa6bf" font-size="13">单位 米 · 比例见右栏</text>';
S += '<line x1="20" y1="82" x2="1900" y2="82" stroke="#2c4a68" stroke-width="1"/>';

/* 四视图 */
for(const f of FIGS){
  S += `<g><rect x="${f.x}" y="${f.y}" width="760" height="500" fill="#04060c" stroke="#22384e"/>`;
  S += `<image x="${f.x}" y="${f.y}" width="760" height="500" preserveAspectRatio="xMidYMid meet" href="data:image/png;base64,${b64(f.file)}"/>`;
  S += `<text x="${f.x+10}" y="${f.y+520}" fill="#9fc0e0" font-size="14">${f.cap}</text></g>`;
}

/* 右栏:标题块 + 尺寸 + 部件清单 */
const RX=1580;
S += `<rect x="${RX}" y="90" width="320" height="330" fill="#0d1420" stroke="#2c4a68"/>`;
S += `<text x="${RX+14}" y="118" fill="#dce8f4" font-size="16" letter-spacing="2">标题块 / TITLE BLOCK</text>`;
const TB=[
 ["工程名称","玄枢号 XUANSHU-1 环形星际飞船"],
 ["图　　号","XSHU-ENG-001 (rev.A)"],
 ["比　　例","1 渲染单位 = 2.5 m"],
 ["投　　影","透视轴测 · WebGL 实时采集"],
 ["采集来源","GitHub Pages 在线渲染"],
 ["日　　期","2026-12-14"],
 ["部　　件","45 部件 / 12 主组件"],
 ["制　　图","ship-designer (AI)"]];
TB.forEach((r,i)=>{
  S += `<text x="${RX+14}" y="${146+i*32}" fill="#6c8098" font-size="12">${r[0]}</text>`;
  S += `<text x="${RX+100}" y="${146+i*32}" fill="#cfe0f2" font-size="12">${r[1]}</text>`;});

S += `<rect x="${RX}" y="440" width="320" height="150" fill="#0d1420" stroke="#2c4a68"/>`;
S += `<text x="${RX+14}" y="466" fill="#dce8f4" font-size="15" letter-spacing="2">主要尺寸 / m</text>`;
const DIMS=["环外径 245 · 环主半径 105","环管径 35 · 毂 50×150","总长 272 · 辐条 75",
 "散热器 55×80×2.5 · 喷口 22","自转 2.9 rpm → 0.99 g"];
DIMS.forEach((d,i)=>{S += `<text x="${RX+14}" y="${492+i*20}" fill="#9fc0e0" font-size="12">${d}</text>`;});

S += `<rect x="${RX}" y="610" width="320" height="560" fill="#0d1420" stroke="#2c4a68"/>`;
S += `<text x="${RX+14}" y="636" fill="#dce8f4" font-size="15" letter-spacing="2">部件清单 / PARTS</text>`;
LEGEND.forEach((r,i)=>{
  S += `<text x="${RX+14}" y="${662+i*52}" fill="#cfe0f2" font-size="12">${i+1}. ${r[0]}</text>`;
  S += `<text x="${RX+14}" y="${678+i*52}" fill="#6c8098" font-size="11">${r[1]}</text>`;});

S += '<text x="30" y="1186" fill="#5c7089" font-size="11">剖切平面:Y=0(移除 Y&gt;0 半区)· 爆炸方向:环组 +Z / 鼻锥组 +Z / 引擎组 -Z / 散热器 ±X / 燃料罐径向 · 造型原创,MIT</text>';
S += '</svg>';
fs.writeFileSync("ship_engineering_drawing.svg", S);
console.log("ship_engineering_drawing.svg", (fs.statSync("ship_engineering_drawing.svg").size/1024/1024).toFixed(2)+" MB");
