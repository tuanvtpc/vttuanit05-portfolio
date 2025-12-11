"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import { DiMsqlServer } from "react-icons/di";
import { FaJava, FaReact, FaDocker, FaGitAlt } from "react-icons/fa";
import {
  SiSpringboot,
  SiNestjs,
  SiFlutter,
  SiPostgresql,
  SiFirebase,
  SiTypescript,
  SiJavascript
} from "react-icons/si";

const skillIcons = [
  { icon: FaJava, color: "#ed8b00", name: "Java" },
  { icon: SiSpringboot, color: "#6db33f", name: "Spring Boot" },
  { icon: SiNestjs, color: "#e0234e", name: "NestJS" },
  { icon: DiMsqlServer, color: "#cc2927", name: "SQL Server" },
  { icon: FaReact, color: "#61dafb", name: "ReactJS" },
  { icon: SiFlutter, color: "#02569b", name: "Flutter" },
  { icon: SiTypescript, color: "#3178c6", name: "TypeScript" },
  { icon: FaDocker, color: "#2496ed", name: "Docker" },
  { icon: SiPostgresql, color: "#4169e1", name: "PostgreSQL" },
  { icon: SiFirebase, color: "#ffca28", name: "Firebase" },
  { icon: FaGitAlt, color: "#f05032", name: "Git" },
  { icon: SiJavascript, color: "#f7df1e", name: "JavaScript" },
];

const SkillOrbit = () => {
  const orbitDuration = 35; // Tăng thời gian lên xíu cho mượt vì vòng quay to hơn
  const radius = 260; // Bán kính rộng hơn để né Avatar to

  // Cấu hình góc nghiêng để tạo hiệu ứng "đường chéo"
  const tiltAngle = 25; // Độ nghiêng (Z-axis)

  return (
    <div className="relative w-[600px] h-[600px] flex items-center justify-center" style={{ perspective: "1000px" }}>
      
      {/* 1. AVATAR (TO LÊN) */}
      <div className="absolute z-10 w-60 h-60 bg-slate-800 rounded-full border-[6px] border-slate-700/50 flex items-center justify-center overflow-hidden shadow-[0_0_80px_rgba(59,130,246,0.4)]">
         <Image 
           src="/avatar.jpg"
           alt="Võ Thanh Tuấn"
           width={240} // Kích thước ảnh thực tế tăng lên
           height={240} 
           className="object-cover w-full h-full"
           priority
         />
         {/* Hiệu ứng viền sáng nhẹ bên trong */}
         <div className="absolute inset-0 rounded-full ring-2 ring-white/10 inset-shadow"></div>
      </div>

      {/* 2. VỆ TINH: CÁC ICON (CHẠY THEO ĐƯỜNG CHÉO) */}
      <motion.div
        // rotateY: Xoay vòng tròn
        // rotateX: Nghiêng ngửa ra sau một chút (15 độ)
        // rotateZ: Nghiêng chéo (tiltAngle)
        animate={{ rotateY: 360, rotateX: 10, rotateZ: tiltAngle }}
        transition={{
          duration: orbitDuration,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute w-full h-full flex items-center justify-center"
        style={{ transformStyle: "preserve-3d" }}
      >
        {skillIcons.map((skill, index) => {
          const angle = (360 / skillIcons.length) * index;
          const IconComponent = skill.icon;

          return (
            <div
              key={index}
              className="absolute flex items-center justify-center"
              style={{
                transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
              }}
            >
              {/* ICON CONTAINER - TỰ XOAY NGƯỢC LẠI ĐỂ LUÔN ĐỨNG THẲNG */}
              <motion.div
                 // rotateY: Khử xoay vòng tròn
                 // rotateX: Khử nghiêng ngửa
                 // rotateZ: Khử nghiêng chéo (-tiltAngle) => Để icon luôn đứng thẳng góc với mắt người nhìn
                 animate={{ rotateY: -360, rotateX: -10, rotateZ: -tiltAngle }}
                 transition={{
                   duration: orbitDuration,
                   repeat: Infinity,
                   ease: "linear",
                 }}
                 className="w-16 h-16 bg-slate-900/90 backdrop-blur-md rounded-2xl border border-slate-600/50 flex items-center justify-center shadow-xl hover:scale-125 hover:border-blue-400 hover:bg-slate-800 transition-all duration-300 group cursor-pointer"
                 title={skill.name}
              >
                <IconComponent size={32} style={{ color: skill.color }} className="group-hover:drop-shadow-[0_0_10px_currentColor] transition-all" />
              </motion.div>
            </div>
          );
        })}
      </motion.div>

      {/* Hiệu ứng nền ánh sáng mờ phía sau */}
      <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-[150px] -z-10 transform rotate-12"></div>
    </div>
  );
};

export default SkillOrbit;